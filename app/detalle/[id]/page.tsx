"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { StayHeader } from "@/components/StayHeader";
import { stays } from "@/components/mock-data";
import { AmenitiesGrid } from "@/components/room/AmenitiesGrid";
import { GuestReviews } from "@/components/room/GuestReviews";
import { HostInfoRow } from "@/components/room/HostInfoRow";
import { ReservationCard } from "@/components/room/ReservationCard";
import { RoomGallery } from "@/components/room/RoomGallery";
import { RoomHeader } from "@/components/room/RoomHeader";
import type { Stay } from "@/types/stay";

const amenities = [
  { icon: "📶", label: "WiFi alta velocidad" },
  { icon: "🍳", label: "Cocina completa" },
  { icon: "❄️", label: "Aire acondicionado" },
  { icon: "📺", label: "Smart TV" },
  { icon: "🔐", label: "Self check-in" },
  { icon: "🛡️", label: "Zona segura" }
];

const guestReviews = [
  {
    user: "Sofia",
    score: 5,
    date: "Mayo 2026",
    text: "Ubicacion impecable, muy limpio y exactamente como en las fotos."
  },
  {
    user: "Mateo",
    score: 4.9,
    date: "Abril 2026",
    text: "La anfitriona respondio rapido y el check-in fue super comodo."
  },
  {
    user: "Camila",
    score: 4.8,
    date: "Marzo 2026",
    text: "El barrio es tranquilo y hay muchos servicios cerca para moverse sin auto."
  },
  {
    user: "Agustin",
    score: 5,
    date: "Febrero 2026",
    text: "Volveria sin dudarlo. Excelente relacion entre precio, confort y ubicacion."
  }
];

const DetailPage = () => {
  const params = useParams<{ id: string }>();
  const [loadedStay, setLoadedStay] = useState<Stay | null>(null);

  useEffect(() => {
    const timerId = window.setTimeout(() => {
      setLoadedStay(stays.find((item) => item.id === params.id) ?? stays[0]);
    }, 900);

    return () => window.clearTimeout(timerId);
  }, [params.id]);

  const loading = !loadedStay || loadedStay.id !== params.id;
  const stay = loading ? null : loadedStay;

  if (!stay) {
    return (
      <div className="min-h-screen bg-neutral-50 text-neutral-900">
        <StayHeader locationLabel="Cargando" dateLabel="Cargando" guestsLabel="..." />
        <main className="mx-auto w-full max-w-[1200px] px-4 pb-24 pt-6 md:px-6">
          <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold text-neutral-600">Cargando detalle de la habitacion...</p>
            <div className="mt-4 h-72 animate-pulse rounded-2xl bg-neutral-200" />
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      <StayHeader locationLabel={stay.zone} dateLabel="Cualquier fecha" guestsLabel={stay.guests + " huespedes"} />

      <main className="mx-auto flex w-full max-w-[1200px] flex-col gap-6 px-4 pb-24 pt-6 md:px-6">
        <RoomHeader stay={stay} />
        <RoomGallery title={stay.title} images={stay.images} />

        <section className="grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <HostInfoRow hostName="Lucia" hostYears={6} />

            <div className="rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm">
              <h2 className="text-2xl font-bold tracking-tight">Alojamiento entero en {stay.city}</h2>
              <p className="mt-2 text-neutral-700">
                {stay.guests} huespedes · {stay.bedrooms} habitacion · {stay.beds} camas · {stay.baths} bano
              </p>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {stay.tags.map((tag) => (
                  <div key={tag} className="rounded-2xl border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm font-semibold text-neutral-700">
                    {tag}
                  </div>
                ))}
              </div>
            </div>

            <AmenitiesGrid amenities={amenities} />
            <GuestReviews overallScore={stay.rating} totalReviews={stay.reviews} reviews={guestReviews} />
          </div>

          <ReservationCard nightlyPrice={stay.nightlyPrice} />
        </section>
      </main>
    </div>
  );
};

export default DetailPage;
