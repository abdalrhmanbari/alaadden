
"use client";

import Carousel from "../Carousel";

const reviews = [
  {
    id: 1,
    text: "خدمة ممتازة وبالوقت المحدد. التنظيف كان دقيق ومرتب.",
    image: "exterior",
  },
  {
    id: 2,
    text: "السيارة صارت نظيفة كأنها جديدة.",
    image: "hero",
  },
  {
    id: 3,
    text: "الحجز كان سهل، والفريق وصل لعند البيت.",
    image: "complete",
  },
  {
    id: 4,
    text: "تنظيف المقاعد فرّق معي كتير.",
    image: "interior",
  },
  {
    id: 5,
    text: "خدمة ممتازة وبالوقت المحدد. التنظيف كان دقيق ومرتب.",
    image: "exterior",
  },
  {
    id: 6,
    text: "السيارة صارت نظيفة كأنها جديدة.",
    image: "hero",
  },
  {
    id: 7,
    text: "الحجز كان سهل، والفريق وصل لعند البيت.",
    image: "complete",
  },
  {
    id: 8,
    text: "تنظيف المقاعد فرّق معي كتير.",
    image: "interior",
  },
];

function ReviewCard({ review }) {
  return (
    <blockquote className="relative isolate flex min-h-[230px] flex-col justify-end gap-1 overflow-hidden rounded-[18px] border border-line bg-ink p-[clamp(16px,2vw,28px)] leading-[1.7] text-white before:absolute before:inset-0 before:-z-10 before:bg-linear-to-b before:from-[#06152818] before:via-[#061528bd] before:to-[#061528f2] before:content-['']">
      <img
        className="absolute inset-0 -z-20 size-full object-cover"
        src={`/img/${review.image}.webp`}
        alt=""
        loading="lazy"
        decoding="async"
        draggable={false}
      />

      <p className="text-[clamp(15px,1.18vw,17px)] font-bold">
        {review.text}
      </p>

      <footer className="text-xs text-[#e0edf9]">
        mazda
      </footer>
    </blockquote>
  );
}

export default function Reviews() {
  return (
    <section
      className="my-14 min-[721px]:my-20"
      aria-labelledby="reviews-heading"
    >
      <div className="mb-6 text-center">
        <h2
          id="reviews-heading"
          className="mb-2 text-[clamp(26px,3vw,42px)] font-extrabold"
        >
          آراء <em>الزبائن</em>
        </h2>

        <p className="text-sm text-[#647b93]">
          أمثلة توضيحية للتصميم، وليست شهادات أو تقييمات فعلية.
        </p>
      </div>

      <Carousel
        label="تصفّح آراء الزبائن"
        variant="reviews"
      >
        {reviews.map((review) => (
          <ReviewCard
            key={review.id}
            review={review}
          />
        ))}
      </Carousel>
    </section>
  );
}
