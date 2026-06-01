"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type CursorMode = "default" | "button" | "image" | "food";

const modeSize: Record<CursorMode, number> = {
  default: 18,
  button: 58,
  image: 88,
  food: 112,
};

export function CustomCursor() {
  const [mode, setMode] = useState<CursorMode>("default");
  const frameRef = useRef(0);
  const latestPointRef = useRef({ x: -100, y: -100 });
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const springX = useSpring(mouseX, { stiffness: 420, damping: 34, mass: 0.35 });
  const springY = useSpring(mouseY, { stiffness: 420, damping: 34, mass: 0.35 });

  useEffect(() => {
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (coarse) return;

    const updatePosition = (event: PointerEvent) => {
      latestPointRef.current = { x: event.clientX, y: event.clientY };
      if (frameRef.current) return;

      frameRef.current = requestAnimationFrame(() => {
        mouseX.set(latestPointRef.current.x);
        mouseY.set(latestPointRef.current.y);
        frameRef.current = 0;
      });
    };

    const updateMode = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      const interactive = target?.closest<HTMLElement>("[data-cursor]");
      setMode((interactive?.dataset.cursor as CursorMode | undefined) ?? "default");
    };

    window.addEventListener("pointermove", updatePosition);
    window.addEventListener("pointerover", updateMode);

    return () => {
      window.removeEventListener("pointermove", updatePosition);
      window.removeEventListener("pointerover", updateMode);
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div
      aria-hidden="true"
      className="custom-cursor pointer-events-none fixed left-0 top-0 z-[100] grid place-items-center rounded-full border border-[#f6e7ad]/70 bg-[radial-gradient(circle,#fff4d6_0%,#d6b25e_42%,rgba(139,93,22,0.45)_72%,transparent_73%)] mix-blend-screen shadow-[0_0_34px_rgba(214,178,94,0.8)]"
      style={{
        x: springX,
        y: springY,
        width: modeSize[mode],
        height: modeSize[mode],
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        opacity: mode === "default" ? 0.78 : 0.95,
        scale: mode === "default" ? 1 : 1.08,
      }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
    >
      <motion.span
        className="size-1.5 rounded-full bg-[#fff4d6]"
        animate={{ scale: mode === "default" ? 1 : 0.35, opacity: mode === "default" ? 1 : 0 }}
      />
    </motion.div>
  );
}
