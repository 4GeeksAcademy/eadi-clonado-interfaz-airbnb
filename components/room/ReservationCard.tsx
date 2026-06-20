"use client";

import { useMemo, useState } from "react";
import { formatUYU } from "@/components/mock-data";

type ReservationCardProps = {
  nightlyPrice: number;
};

export const ReservationCard = ({ nightlyPrice }: ReservationCardProps) => {
  const [checkIn, setCheckIn] = useState("2026-06-23");
  const [checkOut, setCheckOut] = useState("2026-06-28");
  const [guests, setGuests] = useState(2);

  const nights = useMemo(() => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const dayMs = 1000 * 60 * 60 * 24;
    return Math.max(1, Math.round((end.getTime() - start.getTime()) / dayMs));
  }, [checkIn, checkOut]);

  const subtotal = nightlyPrice * nights;
  const fees = Math.round(subtotal * 0.11);
  const total = subtotal + fees;

  return (
    <aside className="md:sticky md:top-28 md:self-start">
      <div className="space-y-4 rounded-3xl border border-neutral-200 bg-white p-5 shadow-md">
        <p className="text-2xl font-black">
          {formatUYU(nightlyPrice)} <span className="text-base font-medium text-neutral-600">por noche</span>
        </p>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <label className="rounded-2xl border border-neutral-300 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-neutral-600">
            Llegada
            <input type="date" value={checkIn} onChange={(event) => setCheckIn(event.target.value)} className="mt-1 block w-full border-0 p-0 text-sm text-neutral-900 outline-none" />
          </label>
          <label className="rounded-2xl border border-neutral-300 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-neutral-600">
            Salida
            <input type="date" value={checkOut} onChange={(event) => setCheckOut(event.target.value)} className="mt-1 block w-full border-0 p-0 text-sm text-neutral-900 outline-none" />
          </label>
        </div>

        <div className="flex items-center justify-between rounded-2xl border border-neutral-300 px-3 py-2">
          <span className="text-sm font-semibold">Huespedes</span>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setGuests((current) => Math.max(1, current - 1))} className="h-8 w-8 rounded-full border border-neutral-300 text-lg">-</button>
            <span className="w-6 text-center text-sm font-semibold">{guests}</span>
            <button type="button" onClick={() => setGuests((current) => Math.min(8, current + 1))} className="h-8 w-8 rounded-full border border-neutral-300 text-lg">+</button>
          </div>
        </div>

        <button className="w-full rounded-2xl bg-rose-500 px-4 py-3 text-sm font-bold text-white transition hover:bg-rose-600">Reservar ahora</button>

        <div className="space-y-2 text-sm text-neutral-700">
          <div className="flex items-center justify-between"><span>{formatUYU(nightlyPrice)} x {nights} noches</span><span>{formatUYU(subtotal)}</span></div>
          <div className="flex items-center justify-between"><span>Tarifa de servicio</span><span>{formatUYU(fees)}</span></div>
          <div className="flex items-center justify-between border-t border-neutral-200 pt-2 text-base font-black text-neutral-900"><span>Total</span><span>{formatUYU(total)}</span></div>
        </div>
      </div>
    </aside>
  );
};
