"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MapPanel } from "@/components/MapPanel";
import { StayCard } from "@/components/StayCard";
import { StayHeader } from "@/components/StayHeader";
import { searchZones, stays } from "@/components/mock-data";

const maxBasePrice = Math.max(...stays.map((stay) => stay.nightlyPrice));

const CatalogPage = () => {
  const router = useRouter();
  const [showFilters, setShowFilters] = useState(false);
  const [mapExpanded, setMapExpanded] = useState(false);
  const [showMobileMap, setShowMobileMap] = useState(true);
  const [selectedZone, setSelectedZone] = useState("Todas");
  const [selectedGuests, setSelectedGuests] = useState(2);
  const [maxPrice, setMaxPrice] = useState(maxBasePrice);
  const [onlyTopRated, setOnlyTopRated] = useState(false);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [selectedStayId, setSelectedStayId] = useState<string | null>(stays[0]?.id ?? null);

  const filteredStays = useMemo(() => {
    const list = stays.filter((stay) => {
      const zoneMatch = selectedZone === "Todas" || stay.zone === selectedZone;
      const guestMatch = stay.guests >= selectedGuests;
      const priceMatch = stay.nightlyPrice <= maxPrice;
      const ratingMatch = !onlyTopRated || stay.rating >= 4.9;
      return zoneMatch && guestMatch && priceMatch && ratingMatch;
    });

    list.sort((a, b) => {
      if (sortOrder === "asc") {
        return a.nightlyPrice - b.nightlyPrice;
      }
      return b.nightlyPrice - a.nightlyPrice;
    });

    return list;
  }, [maxPrice, onlyTopRated, selectedGuests, selectedZone, sortOrder]);

  return (
    <div className="min-h-screen overflow-x-hidden bg-neutral-50 text-neutral-900">
      <StayHeader
        locationLabel={selectedZone === "Todas" ? "Alojamientos en el mapa" : selectedZone}
        dateLabel="Cualquier semana"
        guestsLabel={`${selectedGuests} huespedes`}
        showFiltersButton
        onToggleFilters={() => setShowFilters((current) => !current)}
      />

      {showFilters && (
        <section className="mx-auto mt-4 w-full max-w-[1400px] px-4 md:px-6">
          <div className="grid gap-3 rounded-3xl border border-neutral-200 bg-white p-4 shadow-sm md:grid-cols-4">
            <label className="flex flex-col gap-1 text-sm">
              Zona
              <select
                value={selectedZone}
                onChange={(event) => setSelectedZone(event.target.value)}
                className="rounded-xl border border-neutral-300 px-3 py-2 outline-none focus:border-rose-400"
              >
                <option value="Todas">Todas</option>
                {searchZones.map((zone) => (
                  <option key={zone} value={zone}>
                    {zone}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1 text-sm">
              Huespedes minimos ({selectedGuests})
              <input
                type="range"
                min={1}
                max={6}
                value={selectedGuests}
                onChange={(event) => setSelectedGuests(Number(event.target.value))}
                className="accent-rose-500"
              />
            </label>

            <label className="flex flex-col gap-1 text-sm">
              Precio maximo por noche ({maxPrice} UYU)
              <input
                type="range"
                min={900}
                max={maxBasePrice}
                step={100}
                value={maxPrice}
                onChange={(event) => setMaxPrice(Number(event.target.value))}
                className="accent-rose-500"
              />
            </label>

            <label className="flex items-center gap-2 self-end rounded-xl border border-neutral-300 px-3 py-2 text-sm">
              <input
                type="checkbox"
                checked={onlyTopRated}
                onChange={(event) => setOnlyTopRated(event.target.checked)}
                className="h-4 w-4 accent-rose-500"
              />
              Solo rating 4.9+
            </label>
          </div>
        </section>
      )}

      <main className="mx-auto mt-4 grid w-full max-w-[1500px] gap-4 px-4 pb-20 md:grid-cols-[1fr_1fr] md:px-6">
        <section className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h1 className="text-xl font-black tracking-tight sm:text-2xl">{filteredStays.length} alojamientos encontrados</h1>
            <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto sm:justify-end">
              <label className="flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-3 py-2 text-sm font-semibold text-neutral-700">
                Orden
                <select
                  value={sortOrder}
                  onChange={(event) => setSortOrder(event.target.value as "asc" | "desc")}
                  className="border-0 bg-transparent text-sm font-semibold outline-none"
                >
                  <option value="asc">Precio ascendente</option>
                  <option value="desc">Precio descendente</option>
                </select>
              </label>

              <button
                type="button"
                onClick={() => setShowMobileMap((current) => !current)}
                className="rounded-full border border-neutral-300 bg-white px-4 py-2 text-sm font-semibold md:hidden"
              >
                {showMobileMap ? "Ocultar mapa" : "Mostrar mapa"}
              </button>
            </div>
          </div>

          {showMobileMap && (
            <div className="md:hidden">
              <MapPanel
                stays={filteredStays}
                selectedId={selectedStayId}
                onPick={setSelectedStayId}
                onOpenStay={(id) => router.push(`/rooms/${id}`)}
                fullScreen={mapExpanded}
              />
              <button
                type="button"
                onClick={() => setMapExpanded((current) => !current)}
                className="mt-3 rounded-full border border-neutral-300 bg-white px-4 py-2 text-sm font-semibold"
              >
                {mapExpanded ? "Reducir mapa" : "Ampliar mapa"}
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {filteredStays.map((stay) => (
              <StayCard key={stay.id} stay={stay} selected={selectedStayId === stay.id} />
            ))}
          </div>

          {!showMobileMap && (
            <button
              type="button"
              onClick={() => {
                setShowMobileMap(true);
                setMapExpanded(true);
              }}
              className="fixed bottom-6 left-1/2 z-30 -translate-x-1/2 rounded-full bg-neutral-900 px-5 py-3 text-sm font-semibold text-white shadow-lg md:hidden"
            >
              Ver mapa
            </button>
          )}
        </section>

        <aside className="hidden md:block">
          <div className="sticky top-28 space-y-3">
            <MapPanel
              stays={filteredStays}
              selectedId={selectedStayId}
              onPick={setSelectedStayId}
              onOpenStay={(id) => router.push(`/rooms/${id}`)}
              fullScreen={mapExpanded}
            />
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setMapExpanded((current) => !current)}
                className="rounded-full border border-neutral-300 bg-white px-4 py-2 text-sm font-semibold"
              >
                {mapExpanded ? "Reducir mapa" : "Pantalla completa"}
              </button>
              <Link
                href={selectedStayId ? `/rooms/${selectedStayId}` : "/rooms/pocitos-1"}
                className="rounded-full bg-rose-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-600"
              >
                Ver detalle
              </Link>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
};

export default CatalogPage;
