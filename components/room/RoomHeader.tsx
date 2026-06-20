"use client";

import Link from "next/link";
import type { Stay } from "@/types/stay";

type RoomHeaderProps = {
  stay: Stay;
};

export const RoomHeader = ({ stay }: RoomHeaderProps) => {
  return (
    <header className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <div>
        <h1 className="text-3xl font-black tracking-tight">{stay.title}</h1>
        <p className="mt-1 text-sm text-neutral-600">
          ★ {stay.rating.toFixed(2)} · {stay.reviews} reseñas · {stay.city}, {stay.country}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-neutral-700">
        <Link href="/catalog" className="rounded-full border border-neutral-300 px-4 py-2 hover:bg-white">
          Volver al catalogo
        </Link>
        <button className="rounded-full border border-neutral-300 px-4 py-2 hover:bg-white">Compartir</button>
        <button className="rounded-full border border-neutral-300 px-4 py-2 hover:bg-white">Guardar</button>
      </div>
    </header>
  );
};
