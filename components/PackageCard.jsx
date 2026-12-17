
"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Button from "./ui/Button";

export default function PackageCard({
  plan,
  onSelect,
  isCentered = false,
}) {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  const packageImages = {
    "full-detail": "/img/packege/package_1.jpeg",
    "complete": "/img/packege/package_2.jpeg",
    "interior": "/img/packege/package_3.jpeg",
    "exterior": "/img/packege/package_4.jpeg",
  };

  const image = packageImages[plan.id] || `/img/${plan.image || plan.id}.webp`;
  const isPopular = Boolean(plan.isPopular);

  // Detect desktop screen
  useEffect(() => {
    const media = window.matchMedia("(min-width: 951px)");

    const update = () => setIsDesktop(media.matches);

    update();

    media.addEventListener("change", update);

    return () => {
      media.removeEventListener("change", update);
    };
  }, []);

  // Active package:
  // Mobile/tablet = Popular package
  // Desktop = Centered package
  const isActive = isDesktop ? isCentered : isPopular;

  // Close popup with Escape and prevent background scrolling
  useEffect(() => {
    if (!isServicesOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setIsServicesOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isServicesOpen]);

  return (
    <>
      <article
        className={`
          relative flex h-full flex-col
          rounded-[20px] bg-white
          transition-all duration-200
          min-[951px]:duration-300
          motion-reduce:transition-none
          max-[950px]:translate-y-0 max-[950px]:hover:translate-y-0 max-[950px]:active:translate-y-0

          ${
            isPopular
              ? "border-2 border-brand shadow-[0_8px_28px_#086BCB26] max-[951px]:hover:shadow-[0_12px_32px_#086BCB35]"
              : "border border-line shadow-[0_6px_22px_#143b6510] max-[951px]:hover:shadow-[0_12px_30px_#143b6520]"
          }

          min-[951px]:border-2

          ${
            isCentered
              ? "min-[951px]:-translate-y-10 min-[951px]:border-brand min-[951px]:shadow-[0_12px_32px_#086BCB30]"
              : "min-[951px]:translate-y-0 min-[951px]:border-line min-[951px]:shadow-[0_6px_22px_#143b6510]"
          }
        `}
      >
        {/* Popular Badge */}
        {isPopular && (
          <span className="absolute -top-3 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full bg-brand px-5 py-1.5 text-xs font-extrabold text-white shadow-md">
            ★ الأكثر طلباً
          </span>
        )}

        {/* Package Image */}
        <div className="overflow-hidden rounded-t-[18px]">
          <img
            src={image}
            alt={plan.name}
            width={900}
            height={500}
            loading="lazy"
            decoding="async"
            className="aspect-[1.8] w-full object-cover"
          />
        </div>

        <div className="flex flex-1 flex-col p-4 min-[721px]:p-5">

          {/* Package Name */}
          <h3 className="text-center text-xl font-extrabold">
  {plan.name}
  {plan.emoji && <span aria-hidden="true">{plan.emoji} </span>}
</h3>

{plan.subtitle && (
  <p className="mt-2 text-center text-sm font-bold leading-6 text-brand">
    {plan.subtitle}
  </p>
)}

{plan.description && (
  <p className="mt-3 mb-2 text-center text-sm leading-7 text-slate-600">
    {plan.description}
  </p>
)}

          {/* Price */}
          <div className="my-2 flex items-baseline justify-center gap-2 text-center">
            <strong
              className="inline-flex items-baseline gap-1 text-[32px] font-extrabold text-brand"
              dir="ltr"
            >
              <span className="text-sm font-bold">ل.س</span>
              <span>{plan.price}</span>
            </strong>

            {plan.old && (
              <del
                className="inline-flex items-baseline gap-1 text-sm text-slate-500"
                dir="ltr"
              >
                <span className="text-[10px]">ل.س</span>
                <span>{plan.old}</span>
              </del>
            )}
          </div>

          {plan.durationLabel && (
  <div className="my-3 flex items-center justify-center gap-2 rounded-xl border border-[#DFE8F2] bg-[#EDF5FC] px-3 py-2.5 text-sm font-bold text-brand">
    <svg
      className="size-5 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
    <span>المدة التقريبية: {plan.durationLabel}</span>
  </div>
)}

          {/* First Two Services */}
          <ul className="my-2 space-y-1.5">
            {plan.services.map((service) => (
              <li
                className="before:me-2 before:text-brand before:content-['✓']"
                key={service}
              >
                {service}
              </li>
            ))}
          </ul>

          {/* Open Services Popup */}
          <button
            type="button"
            onClick={() => setIsServicesOpen(true)}
            className="mb-5 inline-flex items-center gap-2 text-right font-bold text-brand transition hover:opacity-75"
          >
            عرض تفاصيل الباقة

            <svg
              className="size-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>

          {/* Booking Button */}
          {!plan.example && (
            <Button
              variant={isActive ? "primary" : "outline"}
              shape="rounded"
              className="mt-auto"
              href="#booking"
              onClick={() => onSelect(plan.id)}
            >
              حجز الخدمة
            </Button>
          )}
        </div>
      </article>

      {/* Services Modal */}
      {isServicesOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 p-3 backdrop-blur-[3px] sm:p-5"
            onClick={() => setIsServicesOpen(false)}
          >
            <div
              dir="ltr"
              role="dialog"
              aria-modal="true"
              aria-labelledby={`package-${plan.id}-title`}
              onClick={(event) => event.stopPropagation()}
              className="
                relative grid
                h-[min(760px,90dvh)]
                w-full max-w-5xl
                grid-cols-1
                grid-rows-[clamp(100px,24vh,180px)_minmax(0,1fr)]
                overflow-hidden
                rounded-[24px]
                bg-white
                shadow-2xl
                md:grid-cols-2
                md:grid-rows-1
                animate-in fade-in zoom-in-95 duration-200
              "
            >

              {/* LEFT: Image */}
              <div className="relative min-h-0 overflow-hidden bg-slate-100">
                <img
                  src={image}
                  alt={plan.name}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* RIGHT: Package Details */}
              <div
                dir="rtl"
                className="relative flex min-h-0 flex-col p-5 sm:p-7"
              >

                {/* Close Button */}
                <button
                  type="button"
                  onClick={() => setIsServicesOpen(false)}
                  aria-label="إغلاق"
                  className="
                    absolute left-5 top-5 z-20
                    flex size-9 items-center justify-center
                    rounded-full bg-slate-100
                    text-xl text-slate-600
                    transition hover:bg-slate-200
                  "
                >
                  ×
                </button>

                {/* Header */}
                <div className="mb-5 mt-1 shrink-0 pe-10">
                  <h2
                    id={`package-${plan.id}-title`}
                    className="text-2xl font-extrabold text-slate-900"
                  >
                    {plan.name}
                  </h2>

                  <div className="mt-2 flex items-baseline gap-2">
                    <strong
                      className="inline-flex items-baseline gap-1 text-3xl font-extrabold text-brand"
                      dir="ltr"
                    >
                      <span className="text-sm font-bold">ل.س</span>
                      <span>{plan.price}</span>
                    </strong>

                    {plan.old && (
                      <del
                        className="inline-flex items-baseline gap-1 text-sm text-slate-400"
                        dir="ltr"
                      >
                        <span className="text-[10px]">ل.س</span>
                        <span>{plan.old}</span>
                      </del>
                    )}
                  </div>

                  {plan.durationLabel && (
  <div className="my-3 flex items-center justify-center gap-2 rounded-xl border border-[#DFE8F2] bg-[#EDF5FC] px-3 py-2.5 text-sm font-bold text-brand">
    <svg
      className="size-5 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
    <span>المدة التقريبية: {plan.durationLabel}</span>
  </div>
)}

                  <p className="mt-2 text-sm text-slate-500">
                    جميع الخدمات المشمولة بهذه الباقة
                  </p>
                </div>

                <div className="mb-4 h-px shrink-0 bg-line" />

                {/* All Services */}
                <div className="min-h-0 flex-1 overflow-y-auto pe-1">
                  <h3 className="mb-4 text-lg font-extrabold">
                    الخدمات المشمولة
                  </h3>

                  <ul className="space-y-4">
                    {plan.services.map((service) => (
                      <li
                        key={service}
                        className="flex items-start gap-3 text-[15px] leading-7 text-slate-700"
                      >
                        <span
                          className="
                            mt-1 flex size-6 shrink-0
                            items-center justify-center
                            rounded-full bg-blue-50
                            text-sm font-bold text-brand
                          "
                        >
                          ✓
                        </span>

                        <div className="min-w-0 flex-1">
  <h4 className="font-extrabold text-slate-900">
    {service}
  </h4>

  {plan.serviceDetails?.[service] && (
    <p className="mt-2 text-sm leading-[1.9] text-slate-600">
      {plan.serviceDetails[service]}
    </p>
  )}
</div>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Modal Booking Button */}
                {!plan.example && (
                  <div className="mt-5 shrink-0 border-t border-line pt-4">
                    <Button
                      variant={isActive ? "primary" : "outline"}
                      shape="rounded"
                      className="w-full"
                      href="#booking"
                      onClick={() => {
                        setIsServicesOpen(false);
                        onSelect(plan.id);
                      }}
                    >
                      حجز الخدمة
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}



