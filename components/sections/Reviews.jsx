"use client";

import Carousel from "../Carousel";

const reviews = [
  {
    id: 1,
    car: "BMW",
    text: "خدمة ممتازة وبالوقت المحدد. التنظيف كان دقيق ومرتب.",
    image: "/img/reviews/review_1.jpg",
  },
  {
    id: 2,
    car: "RANGE ROVER",
    text: "الغسيل الخارجي رجّع للسيارة لمعتها.",
    image: "/img/reviews/review_2.jpg",
  },
  {
    id: 3,
    car: "AUDI",
    text: "السيارة صارت نظيفة كأنها جديدة.",
    image: "/img/reviews/review_3.jpg",
  },
  {
    id: 4,
    car: "MERCEDES",
    text: "الحجز كان سهل، والفريق وصل لعند البيت.",
    image: "/img/reviews/review_4.jpg",
  },
  {
    id: 5,
    car: "MERCEDES",
    text: "اهتمام بالتفاصيل وتنظيف دقيق من الداخل.",
    image: "/img/reviews/review_5.webp",
  },
  {
    id: 6,
    car: "KIA",
    text: "فرق واضح بنظافة داخلية بحالة الوكالة وأكثر",
    image: "/img/reviews/reviews_6.jpg",
  },
  {
    id: 7,
    car: "HYUNDAI",
    text: "تنظيف عميق للمقاعد وإزالة الأوساخ.",
    image: "/img/reviews/review_7.webp",
  },
];


function ReviewCard({ review }) {
  return (
    <blockquote
      dir="rtl"
      className="group flex h-full min-h-[300px] flex-col overflow-hidden rounded-[22px] border border-line bg-white text-white"
    >
      {/* Image */}
      <div className="flex min-h-[200px] max-h-[200px] w-full items-center justify-center overflow-hidden bg-white">
        <img
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transform-none"
          src={review.image}
          alt={`تقييم سيارة ${review.car}`}
          loading="lazy"
          decoding="async"
          draggable={false}
        />
      </div>

      {/* Text */}
      <div className="flex flex-1 flex-col justify-center py-2 px-4">
        <p className="text-[14px] font-bold leading-[1.9] text-[#536981]">
          {review.text}
        </p>

        <footer className="mt-3 text-xs text-[#c5e1ff]">
          <span
            dir="auto"
            className="block text-sm font-bold text-brand"
          >
            {review.car}
          </span>
        </footer>
      </div>
    </blockquote>
  );
}


export default function Reviews() {
  return (
    <section
      className="my-14 min-[721px]:my-20"
      aria-labelledby="reviews-heading"
    >
      <div className="mb-8 text-center">

        <span className="mb-3 inline-block rounded-full bg-ice px-4 py-2 text-sm font-bold text-brand">
          رأيكم بيهمنا
        </span>

        <h2
          id="reviews-heading"
          className="mb-2 text-[clamp(26px,3vw,42px)] font-extrabold"
        >
          آراء <em>الزبائن</em>
        </h2>

        <p className="text-sm text-[#647b93]">
          نماذج توضيحية لحين إضافة تقييمات الزبائن الفعلية.
        </p>

      </div>

      <Carousel
        label="تصفح آراء الزبائن"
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