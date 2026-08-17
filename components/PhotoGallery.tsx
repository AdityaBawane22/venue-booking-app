"use client";

import VenueImage from "@/components/VenueImage";
import { useState } from "react";

interface PhotoGalleryProps {
  images: string[];
  name: string;
}

export default function PhotoGallery({ images, name }: PhotoGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (images.length === 0) {
    return (
      <div className="flex aspect-[16/9] items-center justify-center rounded-xl bg-gray-100 text-gray-400">
        No photos available
      </div>
    );
  }

  return (
    <div>
      <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-gray-100">
        <VenueImage
          key={activeIndex}
          src={images[activeIndex]}
          alt={`${name} - photo ${activeIndex + 1}`}
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 66vw"
          priority
        />
      </div>
      {images.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto">
          {images.map((img, i) => (
            <button
              key={`${i}-${img}`}
              type="button"
              onClick={() => setActiveIndex(i)}
              className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 ${
                i === activeIndex ? "border-brand-600" : "border-transparent"
              }`}
            >
              <VenueImage
                src={img}
                alt={`${name} thumbnail ${i + 1}`}
                className="object-cover"
                sizes="96px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
