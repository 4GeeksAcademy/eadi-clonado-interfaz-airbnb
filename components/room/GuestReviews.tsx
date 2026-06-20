"use client";

type Review = {
  user: string;
  score: number;
  date: string;
  text: string;
};

type GuestReviewsProps = {
  overallScore: number;
  totalReviews: number;
  reviews: Review[];
};

export const GuestReviews = ({ overallScore, totalReviews, reviews }: GuestReviewsProps) => {
  return (
    <section className="rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="text-xl font-bold">Calificaciones y opiniones</h3>
        <p className="text-sm font-semibold text-neutral-700">
          ★ {overallScore.toFixed(2)} · {totalReviews} opiniones
        </p>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {reviews.map((review) => (
          <article key={review.user + review.date} className="rounded-2xl border border-neutral-200 bg-neutral-50 p-3">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold text-neutral-900">{review.user}</p>
              <p className="text-xs font-semibold text-neutral-500">{review.date}</p>
            </div>
            <p className="mt-1 text-sm font-semibold text-neutral-700">★ {review.score.toFixed(1)}</p>
            <p className="mt-2 text-sm text-neutral-700">{review.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
};
