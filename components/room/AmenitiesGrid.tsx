"use client";

type AmenitiesGridProps = {
  amenities: Array<{ icon: string; label: string }>;
};

export const AmenitiesGrid = ({ amenities }: AmenitiesGridProps) => {
  return (
    <section className="rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm">
      <h3 className="text-xl font-bold">Servicios</h3>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {amenities.map((amenity) => (
          <div key={amenity.label} className="flex items-center gap-2 rounded-xl bg-neutral-50 px-3 py-2 text-sm text-neutral-700">
            <span className="text-base" aria-hidden>
              {amenity.icon}
            </span>
            <span>{amenity.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
};
