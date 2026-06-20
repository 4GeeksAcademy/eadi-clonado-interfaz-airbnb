"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { StayCard } from "@/components/StayCard";
import { StayHeader } from "@/components/StayHeader";
import { searchZones, stays } from "@/components/mock-data";
import type { Stay } from "@/types/stay";

const homeCategories = [
  { id: "todas", icon: "🏠", label: "Todas" },
  { id: "playa", icon: "🏖️", label: "Playa" },
  { id: "mansiones", icon: "🏛️", label: "Mansiones" },
  { id: "tendencias", icon: "🔥", label: "Tendencias" },
  { id: "diseno", icon: "🎨", label: "Diseno" },
  { id: "urbano", icon: "🌆", label: "Urbano" }
];

const initialZone = "Todas";
const initialGuests = 2;
const initialCategory = homeCategories[0].id;
const initialSearch = "";

function matchesCategory(stay: Stay, categoryId: string): boolean {
  if (categoryId === "todas") {
    return true;
  }

  if (categoryId === "playa") {
    return stay.distanceKm <= 2.2;
  }

  if (categoryId === "mansiones") {
    return stay.nightlyPrice >= 2500;
  }

  if (categoryId === "tendencias") {
    return stay.rating >= 4.9;
  }

  if (categoryId === "diseno") {
    return stay.tags.some((tag) => tag.toLowerCase().includes("favorito") || tag.toLowerCase().includes("ideal"));
  }

  if (categoryId === "urbano") {
    return stay.zone === "Cordon" || stay.zone === "Palermo" || stay.zone === "Centro";
  }

  return true;
}

function filterVisibleStays(
  baseStays: Stay[],
  zone: string,
  guests: number,
  category: string,
  search: string
): Stay[] {
  const normalizedSearch = search.trim().toLowerCase();

  return baseStays.filter((stay) => {
    const zoneMatch = zone === "Todas" || stay.zone === zone;
    const guestMatch = stay.guests >= guests;
    const categoryMatch = matchesCategory(stay, category);
    const searchMatch =
      normalizedSearch.length === 0 ||
      stay.title.toLowerCase().includes(normalizedSearch) ||
      stay.zone.toLowerCase().includes(normalizedSearch) ||
      stay.city.toLowerCase().includes(normalizedSearch);

    return zoneMatch && guestMatch && categoryMatch && searchMatch;
  });
}

const HomePage = () => {
  const [selectedZone, setSelectedZone] = useState(initialZone);
  const [guestCount, setGuestCount] = useState(initialGuests);
  const [searchText, setSearchText] = useState("");
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [loading, setLoading] = useState(true);
  const [allStays, setAllStays] = useState<Stay[]>([]);
  const [visibleStays, setVisibleStays] = useState<Stay[]>([]);

  const updateVisibleStays = (options?: {
    nextZone?: string;
    nextGuests?: number;
    nextCategory?: string;
    nextSearch?: string;
    nextAllStays?: Stay[];
  }) => {
    const zone = options?.nextZone ?? selectedZone;
    const guests = options?.nextGuests ?? guestCount;
    const category = options?.nextCategory ?? activeCategory;
    const search = options?.nextSearch ?? searchText;
    const base = options?.nextAllStays ?? allStays;
    setVisibleStays(filterVisibleStays(base, zone, guests, category, search));
  };

  useEffect(() => {
    const timerId = window.setTimeout(() => {
      const loaded = stays;
      setAllStays(loaded);
      setVisibleStays(filterVisibleStays(loaded, initialZone, initialGuests, initialCategory, initialSearch));
      setLoading(false);
    }, 1000);

    return () => window.clearTimeout(timerId);
  }, []);

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      <StayHeader
        locationLabel={selectedZone}
        dateLabel="Cualquier fecha"
        guestsLabel={guestCount + " huespedes"}
        searchValue={searchText}
        onSearchValueChange={(value) => {
          setSearchText(value);
          updateVisibleStays({ nextSearch: value });
        }}
        searchPlaceholder="Busca por zona, ciudad o titulo"
      />

      <section className="mx-auto w-full max-w-[1400px] px-4 pt-4 md:px-6">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {homeCategories.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => {
                  setActiveCategory(category.id);
                  updateVisibleStays({ nextCategory: category.id });
                }}
                className={[
                  "shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition",
                  isActive
                    ? "border-neutral-900 bg-neutral-900 text-white"
                    : "border-neutral-300 bg-white text-neutral-700 hover:border-neutral-400"
                ].join(" ")}
              >
                {category.icon + " " + category.label}
              </button>
            );
          })}
        </div>
      </section>

      <main className="mx-auto flex w-full max-w-[1400px] flex-col gap-8 px-4 pb-16 pt-6 md:px-6">
        <section className="rounded-3xl border border-neutral-200 bg-gradient-to-r from-rose-50 via-white to-amber-50 p-5 shadow-sm md:p-7">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-rose-500">Escapadas 2026</p>
              <h1 className="mt-2 text-3xl font-black tracking-tight text-neutral-900 md:text-4xl">
                Encuentra tu proxima estadia ideal
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-neutral-600 md:text-base">
                Inspirado en una experiencia de reserva real: compara zonas, precios y ratings en segundos.
              </p>
            </div>

            <div className="grid w-full grid-cols-1 gap-2 sm:grid-cols-3 md:w-auto">
              <select
                value={selectedZone}
                onChange={(event) => {
                  const nextZone = event.target.value;
                  setSelectedZone(nextZone);
                  updateVisibleStays({ nextZone });
                }}
                className="rounded-2xl border border-neutral-300 bg-white px-4 py-3 text-sm font-medium outline-none transition focus:border-rose-400"
              >
                <option value="Todas">Todas</option>
                {searchZones.map((zone) => (
                  <option key={zone} value={zone}>
                    {zone}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => {
                  const nextGuests = Math.max(1, guestCount - 1);
                  setGuestCount(nextGuests);
                  updateVisibleStays({ nextGuests });
                }}
                className="rounded-2xl border border-neutral-300 bg-white px-4 py-3 text-sm font-medium text-neutral-700 transition hover:border-neutral-400"
              >
                - Huesped
              </button>

              <button
                type="button"
                onClick={() => {
                  const nextGuests = guestCount + 1;
                  setGuestCount(nextGuests);
                  updateVisibleStays({ nextGuests });
                }}
                className="rounded-2xl bg-rose-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-rose-600"
              >
                {"+ Huesped (" + guestCount + ")"}
              </button>
            </div>
          </div>

          <div className="mt-5">
            <Link
              href="/catalog"
              className="inline-flex items-center gap-2 rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-neutral-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-300"
            >
              Ver catalogo completo
              <span aria-hidden>→</span>
            </Link>
          </div>
        </section>

        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-neutral-900">Alojamientos disponibles</h2>
              <p className="text-sm text-neutral-500">{visibleStays.length} tarjetas visibles en tiempo real</p>
            </div>
            <Link
              href="/catalog"
              className="rounded-full border border-neutral-300 px-3 py-1.5 text-sm font-semibold text-neutral-700 transition hover:border-neutral-400 hover:bg-white"
            >
              Ir a catalogo
            </Link>
          </div>

          {loading ? (
            <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm">
              <p className="text-sm font-semibold text-neutral-600">Cargando alojamientos...</p>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {[1, 2, 3].map((skeleton) => (
                  <div key={skeleton} className="h-72 animate-pulse rounded-3xl bg-neutral-200" />
                ))}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visibleStays.map((stay) => (
                <StayCard key={stay.id} stay={stay} />
              ))}
            </div>
          )}

          {!loading && visibleStays.length === 0 && (
            <div className="rounded-2xl border border-neutral-200 bg-white p-5 text-sm text-neutral-600">
              No hay resultados para el filtro actual. Ajusta busqueda, categoria o huespedes.
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default HomePage;
