"use client";

import Link from "next/link";
import { useState } from "react";
import type { Stay } from "@/types/stay";
import { formatUYU } from "./mock-data";

type StayCardProps = {
  stay: Stay;
  selected?: boolean;
  showMeta?: boolean;
};

export const StayCard = ({ stay, selected = false, showMeta = true }: StayCardProps) => {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <article
      className={[
        "group overflow-hidden rounded-3xl border bg-white shadow-sm transition duration-300",
        selected
          ? "border-rose-300 shadow-[0_12px_40px_-18px_rgba(244,63,94,0.55)]"
          : "border-neutral-200 hover:-translate-y-0.5 hover:shadow-md"
      ].join(" ")}
    >
      <Link href={`/rooms/${stay.id}`} className="block">
        <div className="relative">
          <img
            src={stay.images[0]}
            alt={stay.title}
            className="h-56 w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          />
          {stay.tags[0] ? (
            <span className="absolute left-3 top-3 rounded-full bg-white/92 px-3 py-1 text-xs font-semibold text-neutral-700 shadow-sm">
              {stay.tags[0]}
            </span>
          ) : null}
          <button
            type="button"
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              setIsFavorite((current) => !current);
            }}
            aria-label={isFavorite ? "Quitar de favoritos" : "Guardar en favoritos"}
            className="absolute right-3 top-3 rounded-full bg-black/35 p-2 text-white"
          >
            {isFavorite ? "♥" : "♡"}
          </button>
        </div>

        <div className="space-y-1.5 p-4">
          <div className="flex items-start justify-between gap-2">
            <h3 className="line-clamp-1 text-base font-semibold text-neutral-900">{stay.title}</h3>
            <p className="shrink-0 text-sm font-semibold text-neutral-800">★ {stay.rating.toFixed(2)}</p>
          </div>

          <p className="text-sm text-neutral-600">{stay.description}</p>

          {showMeta && (
            <p className="text-sm text-neutral-500">
              {stay.distanceKm} km · {stay.totalNights} noches
            </p>
          )}

          <p className="pt-1 text-sm text-neutral-700">
            <span className="font-bold text-neutral-900">{formatUYU(stay.nightlyPrice)}</span> por noche
          </p>
        </div>
      </Link>
    </article>
  );
};
