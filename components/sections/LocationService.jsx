
import Button from "../ui/Button";

export default function LocationService() {
  return (
    <section
      className="mx-auto my-14 grid w-full max-w-[1120px] grid-cols-1 gap-4 min-[721px]:my-20 min-[721px]:grid-cols-2 min-[721px]:gap-[18px]"
      aria-label="خدمة غسيل السيارات المتنقلة"
      dir="rtl"
    >
      {/* Image - Left on Desktop */}
      <div className="relative isolate order-1 grid min-h-[230px] place-items-center overflow-hidden rounded-[24px] border border-[#252b34] bg-[#17191d] min-[721px]:order-2 min-[721px]:min-h-[300px]">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_90%,#26384a_0%,transparent_58%)]" />

        <img
          className="h-[230px] w-full max-w-[310px] object-contain [mask-image:radial-gradient(ellipse_closest-side,#000_84%,transparent_100%)] min-[721px]:h-[300px]"
          src="/images/car-location.webp"
          alt="سيارة مع علامة تحديد الموقع"
          width={360}
          height={360}
          loading="lazy"
          decoding="async"
        />
      </div>

      {/* Text - Right on Desktop */}
      <div className="relative order-2 flex min-h-[230px] flex-col items-start justify-center overflow-hidden rounded-[24px] border border-[#dceaf6] bg-linear-to-br from-[#f8fcff] to-[#eaf5ff] p-6 text-right text-ink min-[721px]:order-1 min-[721px]:min-h-[300px] min-[721px]:p-10">
        <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#deedfb] px-3 py-1.5 text-[13px] font-bold leading-relaxed text-brand">
          <svg
            className="size-[17px]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          خدمة متنقلة
        </span>

        <h2 className="mb-2 text-right text-[clamp(26px,3.2vw,38px)] font-extrabold leading-[1.45]">
          أين توجد سيارتك اليوم؟
        </h2>

        <p className="mb-5 text-[15px] leading-8 text-[#4a637c] min-[721px]:text-base">
          منوصل لموقعك ومنعتني بسيارتك.
        </p>

        <Button variant="primary" href="#booking">
          احجز غسيلك

          <svg
            className="size-[19px]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M19 12H5m7 7-7-7 7-7" />
          </svg>
        </Button>
      </div>
    </section>
  );
}
