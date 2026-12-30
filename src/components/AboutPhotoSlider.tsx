import { useState, useEffect } from "react";

export type AboutSlide = {
  src: string;
  alt: string;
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
      className="relative w-full h-[440px] rounded-[20px] overflow-hidden bg-black"
      style={{ border: `1px solid ${accent}33` }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {images.map((img, i) => (
        <img
          key={img.src}
          src={img.src}
          alt={img.alt}
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-in-out"
          style={{
            objectPosition: "center",
            opacity: i === idx ? 1 : 0,
          }}
        />
      ))}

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
