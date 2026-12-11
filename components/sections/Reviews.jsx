"use client";

import { useEffect, useState } from "react";
import Carousel from "../Carousel";

const reviews = [
  { text: "خدمة ممتازة وبالوقت المحدد. التنظيف كان دقيق ومرتب.", image: "exterior" },
  { text: "السيارة صارت نظيفة كأنها جديدة.", image: "hero" },
  { text: "الحجز كان سهل، والفريق وصل لعند البيت.", image: "complete" },
  { text: "تنظيف المقاعد فرّق معي كتير.", image: "interior" },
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
      />
      <p className="text-[clamp(15px,1.18vw,17px)] font-bold">{review.text}</p>
      <footer className="text-xs text-[#e0edf9]">mazda</footer>
    </blockquote>
  );
}

export default function Reviews() {
  const [offset, setOffset] = useState(0);
  const [canRotate, setCanRotate] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia(
      "(min-width: 64rem) and (prefers-reduced-motion: no-preference)",
    );
    const update = () => setCanRotate(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!canRotate || hovering || focused) return undefined;
    const timer = window.setInterval(() => {
      setOffset((current) => (current + 1) % reviews.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [canRotate, hovering, focused]);

  const ordered = [...reviews.slice(offset), ...reviews.slice(0, offset)];

  return (
    <section className="my-14 min-[721px]:my-20" aria-labelledby="reviews-heading">
      <div className="mb-6 text-center">
        <h2 id="reviews-heading" className="mb-2 text-[clamp(26px,3vw,42px)] font-extrabold">
          آراء <em>الزبائن</em>
        </h2>
        <p className="text-sm text-[#647b93]">
          أمثلة توضيحية للتصميم، وليست شهادات أو تقييمات فعلية.
        </p>
      </div>

      <div className="lg:hidden">
        <Carousel label="تصفّح آراء الزبائن" variant="reviews">
          {reviews.map((review) => (
            <ReviewCard key={review.text} review={review} />
          ))}
        </Carousel>
      </div>

      <div
        className="hidden lg:block"
        onPointerEnter={() => setHovering(true)}
        onPointerLeave={() => setHovering(false)}
        onFocus={() => setFocused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
        }}
      >
        <div
          className="grid grid-cols-4 gap-[18px] motion-safe:animate-review-shift"
          key={offset}
        >
          {ordered.map((review) => (
            <ReviewCard key={review.text} review={review} />
          ))}
        </div>

        <div className="mt-2 flex items-center justify-center gap-1" role="group" aria-label="مواضع آراء الزبائن">
          {reviews.map((review, index) => (
            <button
              key={review.text}
              type="button"
              className="grid min-h-11 place-items-center rounded-full"
              aria-label={`انتقل إلى الموضع ${index + 1}`}
              aria-current={index === offset ? "true" : undefined}
              onClick={() => setOffset(index)}
            >
              <span className={`size-2 rounded-full ${index === offset ? "bg-brand" : "bg-[#9db8d2]"}`} aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
