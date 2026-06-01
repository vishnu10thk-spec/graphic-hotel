import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const baseUrl = process.env.AUDIT_URL ?? "http://localhost:3001";
const outDir = join(process.cwd(), "audit-artifacts");
const breakpoints = [
  { width: 320, height: 760, name: "mobile-320" },
  { width: 375, height: 812, name: "mobile-375" },
  { width: 390, height: 844, name: "mobile-390" },
  { width: 414, height: 896, name: "mobile-414" },
  { width: 768, height: 1024, name: "tablet-768" },
  { width: 1024, height: 768, name: "tablet-1024" },
  { width: 1280, height: 900, name: "desktop-1280" },
  { width: 1440, height: 1000, name: "desktop-1440" },
  { width: 1920, height: 1080, name: "desktop-1920" },
  { width: 2560, height: 1440, name: "desktop-2560" },
  { width: 3840, height: 2160, name: "desktop-3840" },
];

const criticalViewports = new Set(["mobile-390", "tablet-1024", "desktop-1440"]);

await mkdir(outDir, { recursive: true });

async function launchBrowser() {
  try {
    return await chromium.launch({ channel: "msedge", headless: true });
  } catch {
    return chromium.launch({ headless: true });
  }
}

const browser = await launchBrowser();
const summary = [];

for (const viewport of breakpoints) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: viewport.width >= 1920 ? 1 : 1,
    reducedMotion: "no-preference",
  });
  const page = await context.newPage();
  const consoleMessages = [];
  const failedRequests = [];
  const badResponses = [];

  page.on("console", (message) => {
    if (["warning", "error"].includes(message.type())) {
      consoleMessages.push({ type: message.type(), text: message.text() });
    }
  });
  page.on("pageerror", (error) => {
    consoleMessages.push({ type: "pageerror", text: error.message });
  });
  page.on("requestfailed", (request) => {
    failedRequests.push({
      url: request.url(),
      resourceType: request.resourceType(),
      failure: request.failure()?.errorText ?? "unknown",
    });
  });
  page.on("response", (response) => {
    if (response.status() >= 400) {
      badResponses.push({ url: response.url(), status: response.status() });
    }
  });

  await page.goto(baseUrl, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForLoadState("load", { timeout: 60000 }).catch(() => undefined);
  await page.waitForTimeout(1400);

  const initialMetrics = await page.evaluate(() => ({
    url: location.href,
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    bodyHeight: document.body.scrollHeight,
    resourceCount: performance.getEntriesByType("resource").length,
    resources: performance
      .getEntriesByType("resource")
      .filter((entry) => /\.(mp4|webm|png|jpe?g|avif|webp)(\?|$)|_next\/image/.test(entry.name))
      .map((entry) => ({
        name: entry.name,
        transferSize: "transferSize" in entry ? entry.transferSize : 0,
        decodedBodySize: "decodedBodySize" in entry ? entry.decodedBodySize : 0,
        duration: entry.duration,
      })),
  }));

  await page.evaluate(async () => {
    const max = document.body.scrollHeight - innerHeight;
    const steps = Math.max(4, Math.min(10, Math.ceil(max / 650)));
    for (let step = 0; step <= steps; step += 1) {
      scrollTo({ top: (max / steps) * step, behavior: "instant" });
      await new Promise((resolve) => setTimeout(resolve, 220));
    }
    scrollTo({ top: 0, behavior: "instant" });
  });
  await page.waitForFunction(
    () => Array.from(document.images).every((image) => image.complete),
    null,
    { timeout: 30000 },
  ).catch(() => undefined);
  await page.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => undefined);
  await page.waitForTimeout(800);

  const runtime = await page.evaluate(async () => {
    const fpsSamples = [];
    let frames = 0;
    let start = performance.now();
    await new Promise((resolve) => {
      function tick(now) {
        frames += 1;
        if (now - start >= 1000) {
          fpsSamples.push(frames);
          frames = 0;
          start = now;
          if (fpsSamples.length >= 2) resolve();
        }
        requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });

    const media = Array.from(document.querySelectorAll("video, img")).map((element) => {
      const rect = element.getBoundingClientRect();
      if (element instanceof HTMLVideoElement) {
        return {
          tag: "video",
          src: element.currentSrc || element.querySelector("source")?.src || "",
          poster: element.poster,
          readyState: element.readyState,
          paused: element.paused,
          visible: rect.width > 0 && rect.height > 0 && getComputedStyle(element).display !== "none",
          width: Math.round(rect.width),
          height: Math.round(rect.height),
        };
      }
      return {
        tag: "img",
        src: element.currentSrc || element.src,
        complete: element.complete,
        naturalWidth: element.naturalWidth,
        naturalHeight: element.naturalHeight,
        visible: rect.width > 0 && rect.height > 0 && getComputedStyle(element).display !== "none",
        width: Math.round(rect.width),
        height: Math.round(rect.height),
      };
    });

    const sections = Array.from(document.querySelectorAll("main > section")).map((section, index) => {
      const rect = section.getBoundingClientRect();
      const heading = section.querySelector("h1,h2,h3")?.textContent?.trim() ?? `Section ${index + 1}`;
      return {
        index,
        heading,
        width: Math.round(rect.width),
        height: Math.round(rect.height),
      };
    });

    const canvases = Array.from(document.querySelectorAll("canvas")).map((canvas) => {
      const rect = canvas.getBoundingClientRect();
      return { width: Math.round(rect.width), height: Math.round(rect.height), visible: rect.width > 0 && rect.height > 0 };
    });

    return {
      fpsSamples,
      averageFps: fpsSamples.reduce((sum, fps) => sum + fps, 0) / fpsSamples.length,
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      overflowX: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
      media,
      sections,
      canvases,
    };
  });

  if (criticalViewports.has(viewport.name)) {
    await page.screenshot({
      path: join(outDir, `${viewport.name}.png`),
      fullPage: false,
      animations: "disabled",
      timeout: 90000,
    });
  }

  summary.push({
    viewport,
    consoleMessages,
    failedRequests,
    badResponses,
    initialMetrics,
    runtime,
  });

  await context.close();
}

await browser.close();
await writeFile(join(outDir, "runtime-audit.json"), JSON.stringify(summary, null, 2));

const failures = summary.flatMap((item) => [
  ...item.consoleMessages.map((message) => ({ viewport: item.viewport.name, kind: "console", ...message })),
  ...item.failedRequests.map((request) => ({ viewport: item.viewport.name, kind: "requestfailed", ...request })),
  ...item.badResponses.map((response) => ({ viewport: item.viewport.name, kind: "badresponse", ...response })),
]);

console.log(JSON.stringify({
  baseUrl,
  viewports: summary.length,
  failures: failures.length,
  failureSample: failures.slice(0, 20),
  fps: summary.map((item) => ({ viewport: item.viewport.name, averageFps: item.runtime.averageFps })),
  overflow: summary.filter((item) => item.runtime.overflowX).map((item) => item.viewport.name),
}, null, 2));
