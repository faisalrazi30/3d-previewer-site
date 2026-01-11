"use client";

import { useEffect, useMemo } from "react";

export function VideoModal({
  open,
  title,
  src,
  onClose
}: {
  open: boolean;
  title: string;
  src: string;
  onClose: () => void;
}) {
  const videoKey = useMemo(() => (open ? `${src}:${Date.now()}` : "closed"), [open, src]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="absolute inset-0 z-20">
      <button
        type="button"
        aria-label="Close video"
        className="absolute inset-0 bg-black/55 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="pointer-events-none absolute inset-0 grid place-items-center p-4">
        <div className="pointer-events-auto w-[min(1080px,96vw)] overflow-hidden rounded-3xl border border-white/10 bg-black shadow-[0_40px_160px_rgba(0,0,0,0.8)]">
          <div className="flex items-center justify-between gap-4 border-b border-white/10 bg-white/5 px-5 py-3">
            <div className="min-w-0">
              <div className="truncate text-sm font-medium text-white">{title}</div>
              <div className="truncate text-xs text-white/60">{src}</div>
            </div>
            <button
              type="button"
              className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs text-white/80 transition hover:bg-white/15"
              onClick={onClose}
            >
              Close
            </button>
          </div>

          <div className="relative bg-black">
            <video
              key={videoKey}
              src={src}
              controls
              autoPlay
              playsInline
              className="aspect-video w-full"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </div>
  );
}

