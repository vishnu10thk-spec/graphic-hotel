import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const baseUrl = process.env.AUDIT_URL ?? "http://localhost:3000";
const outDir = join(process.cwd(), "audit-artifacts", "dish-theatre");
const viewports = [
  { name: "mobile", width: 390, height: 844 },
  { name: "tablet", width: 1024, height: 768 },
  { name: "desktop", width: 1440, height: 1000 },
];

await mkdir(outDir, { recursive: true });

async function launchBrowser() {
  try {
    return await chromium.launch({ channel: "msedge", headless: true });
  } catch {
    return chromium.launch({ headless: true });
  }
}

const browser = await launchBrowser();
const results = [];

for (const viewport of viewports) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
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

  const section = page.locator("section", {
    has: page.getByRole("heading", { name: /A dish that follows your presence/i }),
  });
  await section.scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);
  await page.waitForFunction(
    () => Array.from(document.images).every((image) => image.complete),
    null,
    { timeout: 30000 },
  ).catch(() => undefined);

  const card = section.locator("[data-cursor='food']").last();
  await card.screenshot({
    path: join(outDir, `${viewport.name}-dish-card.png`),
    animations: "disabled",
  });
  await section.screenshot({
    path: join(outDir, `${viewport.name}-dish-section.png`),
    animations: "disabled",
  });

  const data = await section.evaluate((sectionElement) => {
    const cardElement = Array.from(sectionElement.querySelectorAll("[data-cursor='food']")).at(-1);
    const cardRect = cardElement?.getBoundingClientRect();
    const cardStyle = cardElement ? getComputedStyle(cardElement) : null;
    const elements = cardElement
      ? Array.from(cardElement.querySelectorAll("*")).map((element) => {
          const rect = element.getBoundingClientRect();
          const style = getComputedStyle(element);
          return {
            tag: element.tagName.toLowerCase(),
            text: element.textContent?.trim().slice(0, 80) ?? "",
            className: element.getAttribute("class") ?? "",
            src:
              element instanceof HTMLImageElement
                ? element.currentSrc || element.src
                : element instanceof HTMLVideoElement
                  ? element.currentSrc || element.querySelector("source")?.src || ""
                  : "",
            complete: element instanceof HTMLImageElement ? element.complete : undefined,
            naturalWidth: element instanceof HTMLImageElement ? element.naturalWidth : undefined,
            naturalHeight: element instanceof HTMLImageElement ? element.naturalHeight : undefined,
            readyState: element instanceof HTMLVideoElement ? element.readyState : undefined,
            paused: element instanceof HTMLVideoElement ? element.paused : undefined,
            display: style.display,
            visibility: style.visibility,
            opacity: style.opacity,
            zIndex: style.zIndex,
            position: style.position,
            overflow: style.overflow,
            pointerEvents: style.pointerEvents,
            mixBlendMode: style.mixBlendMode,
            width: Math.round(rect.width),
            height: Math.round(rect.height),
            visible:
              rect.width > 0 &&
              rect.height > 0 &&
              style.display !== "none" &&
              style.visibility !== "hidden" &&
              Number(style.opacity) > 0.01,
          };
        })
      : [];

    const images = elements.filter((element) => element.tag === "img");
    const videos = elements.filter((element) => element.tag === "video");
    const meaningfulText = elements
      .filter((element) => element.text && element.visible)
      .map((element) => element.text)
      .slice(0, 12);

    return {
      sectionHeading: sectionElement.querySelector("h1,h2,h3")?.textContent?.trim(),
      card: cardElement
        ? {
            width: Math.round(cardRect?.width ?? 0),
            height: Math.round(cardRect?.height ?? 0),
            display: cardStyle?.display,
            visibility: cardStyle?.visibility,
            opacity: cardStyle?.opacity,
            zIndex: cardStyle?.zIndex,
            position: cardStyle?.position,
            overflow: cardStyle?.overflow,
          }
        : null,
      images,
      videos,
      meaningfulText,
      elementCount: elements.length,
      brokenImages: images.filter((image) => !image.complete || !image.naturalWidth).length,
      invisibleImages: images.filter((image) => !image.visible).length,
      hiddenVideos: videos.filter((video) => !video.visible).length,
      blackOrEmptyLikely: images.length === 0 && meaningfulText.length < 3,
    };
  });

  const fps = await page.evaluate(async () => {
    const samples = [];
    let frames = 0;
    let start = performance.now();
    await new Promise((resolve) => {
      function tick(now) {
        frames += 1;
        if (now - start >= 1000) {
          samples.push(frames);
          frames = 0;
          start = now;
          if (samples.length >= 2) resolve();
        }
        requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
    return samples.reduce((sum, item) => sum + item, 0) / samples.length;
  });

  results.push({
    viewport,
    consoleMessages,
    failedRequests,
    badResponses,
    fps,
    data,
  });

  await context.close();
}

await browser.close();
await writeFile(join(outDir, "dish-theatre-audit.json"), JSON.stringify(results, null, 2));

console.log(
  JSON.stringify(
    {
      baseUrl,
      failures: results.reduce(
        (sum, result) => sum + result.consoleMessages.length + result.failedRequests.length + result.badResponses.length,
        0,
      ),
      summary: results.map((result) => ({
        viewport: result.viewport.name,
        fps: result.fps,
        card: result.data.card,
        images: result.data.images.map((image) => ({
          src: image.src,
          width: image.width,
          height: image.height,
          complete: image.complete,
          naturalWidth: image.naturalWidth,
          naturalHeight: image.naturalHeight,
          visible: image.visible,
          opacity: image.opacity,
          zIndex: image.zIndex,
          mixBlendMode: image.mixBlendMode,
        })),
        videos: result.data.videos,
        meaningfulText: result.data.meaningfulText,
        blackOrEmptyLikely: result.data.blackOrEmptyLikely,
        brokenImages: result.data.brokenImages,
        invisibleImages: result.data.invisibleImages,
        hiddenVideos: result.data.hiddenVideos,
        consoleMessages: result.consoleMessages,
        failedRequests: result.failedRequests,
        badResponses: result.badResponses,
      })),
    },
    null,
    2,
  ),
);
