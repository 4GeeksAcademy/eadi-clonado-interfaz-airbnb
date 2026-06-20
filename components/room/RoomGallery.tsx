"use client";

import { useState } from "react";

type RoomGalleryProps = {
  title: string;
  images: string[];
};

export const RoomGallery = ({ title, images }: RoomGalleryProps) => {
  const [imageIndex, setImageIndex] = useState(0);

  const goToPrevious = () => {
    setImageIndex((current) => (current === 0 ? images.length - 1 : current - 1));
  };

  const goToNext = () => {
    setImageIndex((current) => (current === images.length - 1 ? 0 : current + 1));
  };

  return (
    <section className="space-y-3">
      <div className="relative overflow-hidden rounded-3xl border border-neutral-200 bg-white">
        <img
          src={images[imageIndex]}
          alt={title + " imagen " + (imageIndex + 1)}
          className="h-[280px] w-full object-cover sm:h-[360px]"
        />
        <div className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-2">
          <button
            onClick={goToPrevious}
            className="rounded-full bg-black/65 px-4 py-2 text-sm font-semibold text-white"
          >
            Anterior
          </button>
          <button
            onClick={goToNext}
            className="rounded-full bg-black/65 px-4 py-2 text-sm font-semibold text-white"
          >
            Siguiente
          </button>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {images.map((image, index) => (
          <button
            key={image}
            type="button"
            onClick={() => setImageIndex(index)}
            className={[
              "h-16 w-24 shrink-0 overflow-hidden rounded-xl border-2",
              index === imageIndex ? "border-rose-500" : "border-transparent"
            ].join(" ")}
          >
            <img src={image} alt={title + " miniatura " + (index + 1)} className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </section>
  );
};
