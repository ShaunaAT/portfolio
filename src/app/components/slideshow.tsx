"use client";
import { useState } from "react";


export default function SlideShow({ images }: { images: string[] })  {
  const [index, setIndex] = useState(0);

  return (
    <div className="relative w-full aspect-video border border-stroke rounded-lg shadow-md overflow-hidden bg-bg">
      <img
        src={images[index]}
        alt={`Slide ${index + 1}`}
        className="w-full h-full object-contain"
      />

      {/* left button */}
      <button
        aria-label="Previous slide"
        onClick={() => setIndex((i) => (i - 1 + images.length) % images.length)}
        className="absolute left-3 top-1/2 -translate-y-1/2 bg-paragraph text-background px-3 py-1 rounded-full shadow hover:bg-tertiary"
      >
        ‹
      </button>

      {/* right button */}
      <button
        aria-label="Next slide"
        onClick={() => setIndex((i) => (i + 1) % images.length)}
        className="absolute right-3 top-1/2 -translate-y-1/2 bg-paragraph text-background px-3 py-1 rounded-full shadow hover:bg-tertiary"
      >
        ›
      </button>

      {/* slide indicator: a counter on phones, where the dots would not fit */}
      <div className="sm:hidden absolute bottom-2 left-1/2 -translate-x-1/2 px-2 rounded-full bg-paragraph text-background text-xs">
        {index + 1} / {images.length}
      </div>
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 hidden sm:flex gap-2">
        {images.map((_, i) => (
          <span
            key={i}
            onClick={() => setIndex(i)}
            className={`w-3 h-3 rounded-full cursor-pointer ${
              i === index ? "bg-headline" : "bg-stroke/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
}