import { useState, useEffect } from "react";

export type AboutSlide = {
  src: string;
  alt: string;
  fit?: "cover" | "contain";
};

export default function AboutPhotoSlider({
  images,
  accent,
  intervalMs = 1000,
}: {
  images: AboutSlide[];
  accent: string;
  intervalMs?: number;
}) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || images.length <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setIdx((prev) => (prev + 1) % images.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [paused, images.length, intervalMs]);

  return (
    <div
      className="relative w-full h-[440px] rounded-[20px] overflow-hidden bg-[#0a0a0a]"
      style={{ border: `1px solid ${accent}33` }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {images.map((img, i) => {
        const isActive = i === idx;
        const isContain = img.fit === "contain";
        return (
          <div
            key={img.src}
            className="absolute inset-0 transition-opacity duration-500 ease-in-out"
            style={{ opacity: isActive ? 1 : 0 }}
          >
            {isContain && (
              <img
                src={img.src}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover blur-2xl scale-110 opacity-35 pointer-events-none"
              />
            )}
            <img
              src={img.src}
              alt={img.alt}
              className={`relative z-10 w-full h-full ${isContain ? "object-contain" : "object-cover"}`}
              style={{ objectPosition: "center" }}
            />
          </div>
        );
      })}

      {/* Subtle bottom gradient for dot visibility */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16"
        style={{
          background: "linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 100%)",
        }}
      />

      {/* Minimal dot indicators */}
      <div className="absolute bottom-4 left-4 z-10 flex items-center gap-1.5">
        {images.map((img, i) => {
          const active = i === idx;
          return (
            <button
              key={img.src}
              type="button"
              onClick={() => setIdx(i)}
              aria-label={`Show photo ${i + 1}`}
              className="h-1.5 rounded-full transition-all duration-300 cursor-pointer"
              style={{
                width: active ? "20px" : "6px",
                background: active ? accent : "rgba(255,255,255,0.55)",
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
