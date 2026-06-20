"use client";

import Link from "next/link";

type StayHeaderProps = {
  locationLabel: string;
  dateLabel: string;
  guestsLabel: string;
  showFiltersButton?: boolean;
  onToggleFilters?: () => void;
  showCategoryTabs?: boolean;
  searchValue?: string;
  onSearchValueChange?: (value: string) => void;
  searchPlaceholder?: string;
};

const categories = [
  { label: "Alojamientos", href: "/" },
  { label: "Catalogo", href: "/catalog" },
  { label: "Servicios", href: "/catalog?filtro=servicios" }
];

export const StayHeader = ({
  locationLabel,
  dateLabel,
  guestsLabel,
  showFiltersButton = false,
  onToggleFilters,
  showCategoryTabs = false,
  searchValue,
  onSearchValueChange,
  searchPlaceholder = "Buscar alojamientos"
}: StayHeaderProps) => {
  const hasSearchInput = Boolean(onSearchValueChange);

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between gap-3 px-4 py-3 md:px-6">
        <Link
          href="/"
          className="text-2xl font-black tracking-tight text-rose-500 transition hover:text-rose-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
        >
          staybnb
        </Link>

        <div className="hidden min-w-[460px] items-center rounded-full border border-neutral-300 bg-white p-1 shadow-sm md:flex">
          {hasSearchInput ? (
            <>
              <input
                type="text"
                value={searchValue ?? ""}
                onChange={(event) => onSearchValueChange?.(event.target.value)}
                placeholder={searchPlaceholder}
                className="w-full rounded-full bg-white px-4 py-2 text-sm font-medium text-neutral-800 outline-none"
              />
              <span className="h-6 w-px bg-neutral-200" />
              <button className="rounded-full px-4 py-2 text-sm text-neutral-700 transition hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300">
                {dateLabel}
              </button>
              <span className="h-6 w-px bg-neutral-200" />
              <button className="rounded-full px-4 py-2 text-sm text-neutral-700 transition hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300">
                {guestsLabel}
              </button>
            </>
          ) : (
            <>
              <button className="rounded-full px-4 py-2 text-sm font-semibold text-neutral-800 transition hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300">
                {locationLabel}
              </button>
              <span className="h-6 w-px bg-neutral-200" />
              <button className="rounded-full px-4 py-2 text-sm text-neutral-700 transition hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300">
                {dateLabel}
              </button>
              <span className="h-6 w-px bg-neutral-200" />
              <button className="rounded-full px-4 py-2 text-sm text-neutral-700 transition hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300">
                {guestsLabel}
              </button>
            </>
          )}
          <button className="ml-2 rounded-full bg-rose-500 px-3 py-2 text-sm font-semibold text-white transition hover:bg-rose-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300">
            Buscar
          </button>
        </div>

        <div className="flex items-center gap-2">
          {showFiltersButton && (
            <button
              type="button"
              onClick={onToggleFilters}
              className="rounded-full border border-neutral-300 px-3 py-2 text-sm font-medium text-neutral-800 transition hover:border-neutral-400 hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
            >
              Filtros
            </button>
          )}
          <button className="hidden rounded-full px-3 py-2 text-sm font-semibold text-neutral-800 transition hover:bg-neutral-100 md:inline-flex">
            Conviertete en anfitrion
          </button>
          <button className="rounded-full border border-neutral-300 p-2 transition hover:bg-neutral-100">🌐</button>
          <button className="rounded-full border border-neutral-300 p-2 transition hover:bg-neutral-100">☰</button>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-[1400px] items-center gap-2 px-4 pb-3 md:hidden">
        {hasSearchInput ? (
          <input
            type="text"
            value={searchValue ?? ""}
            onChange={(event) => onSearchValueChange?.(event.target.value)}
            placeholder={searchPlaceholder}
            className="flex-1 rounded-full border border-neutral-300 bg-white px-4 py-2 text-sm shadow-sm outline-none"
          />
        ) : (
          <button className="flex-1 rounded-full border border-neutral-300 bg-white px-4 py-2 text-left text-sm shadow-sm">
            {locationLabel} · {dateLabel} · {guestsLabel}
          </button>
        )}
        {showFiltersButton && (
          <button
            type="button"
            onClick={onToggleFilters}
            className="rounded-full border border-neutral-300 bg-white px-3 py-2 text-sm shadow-sm"
          >
            Filtros
          </button>
        )}
      </div>

      {showCategoryTabs && (
        <div className="mx-auto flex w-full max-w-[1400px] items-center justify-center gap-2 px-4 pb-4">
          {categories.map((category) => (
            <Link
              key={category.label}
              href={category.href}
              className="rounded-full border border-neutral-200 px-4 py-2 text-sm font-semibold text-neutral-700 transition hover:border-neutral-300 hover:bg-neutral-100"
            >
              {category.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
};
