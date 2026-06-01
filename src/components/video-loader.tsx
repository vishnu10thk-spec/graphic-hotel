"use client";

import Image from "next/image";
import { memo, useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

type VideoLoaderProps = {
  src: string;
  poster: string;
  className?: string;
  overlayClassName?: string;
  label?: string;
  sizes?: string;
  priority?: boolean;
  lazy?: boolean;
};

function VideoLoaderComponent({
  src,
  poster,
  className,
  overlayClassName,
  label,
  sizes = "100vw",
  priority = false,
  lazy = true,
}: VideoLoaderProps) {
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [inView, setInView] = useState(!lazy || priority);
  const [allowVideo, setAllowVideo] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setAllowVideo(
        window.innerWidth <= 1366 &&
          !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
          !window.matchMedia("(pointer: coarse)").matches,
      );
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (inView || !lazy || !rootRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "360px 0px" },
    );

    observer.observe(rootRef.current);
    return () => observer.disconnect();
  }, [inView, lazy]);

  useEffect(() => {
    if (!allowVideo || !inView || failed || !videoRef.current) return;

    videoRef.current.muted = true;
    videoRef.current.play().catch(() => {
      setFailed(true);
    });
  }, [allowVideo, failed, inView]);

  return (
    <div ref={rootRef} className={cn("relative isolate overflow-hidden bg-[#070302]", className)}>
      <Image
        src={poster}
        alt={label ?? "Luxury restaurant media fallback"}
        fill
        priority={priority}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        sizes={sizes}
        quality={priority ? 86 : 78}
        unoptimized
        className={cn(
          "absolute inset-0 object-cover transition-opacity duration-500",
          ready ? "opacity-50" : "opacity-100",
        )}
      />

      {!ready && !failed && allowVideo && (
        <div className="absolute inset-0 animate-pulse bg-[linear-gradient(110deg,rgba(214,178,94,0.08),rgba(255,244,214,0.12),rgba(84,18,30,0.08))]" />
      )}

      {allowVideo && inView && !failed && (
        <video
          ref={videoRef}
          aria-label={label}
          className={cn(
            "absolute inset-0 size-full object-cover transition-opacity duration-700",
            ready ? "opacity-100" : "opacity-0",
          )}
          autoPlay
          muted
          loop
          playsInline
          preload={priority ? "auto" : "metadata"}
          poster={poster}
          onCanPlay={(event) => {
            setReady(true);
            event.currentTarget.play().catch(() => setFailed(true));
          }}
          onError={() => setFailed(true)}
        >
          <source src={src} type="video/mp4" />
        </video>
      )}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_18%,rgba(255,244,214,0.16),transparent_18rem),radial-gradient(circle_at_78%_52%,rgba(214,178,94,0.12),transparent_22rem)] opacity-70 mix-blend-screen" />
      <div
        className={cn(
          "absolute inset-0 bg-[radial-gradient(circle_at_center,transparent,rgba(0,0,0,0.74)),linear-gradient(180deg,rgba(0,0,0,0.18),rgba(0,0,0,0.72))]",
          overlayClassName,
        )}
      />
    </div>
  );
}

export const VideoLoader = memo(VideoLoaderComponent);
