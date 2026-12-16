import Button from "../ui/Button";
import WhatsAppLink from "../WhatsAppLink";

const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim();
const phone = /^[1-9][0-9]{6,14}$/.test(number ?? "")
  ? `tel:+${number}`
  : null;

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="w-full overflow-hidden bg-[#061a36]"
    >
      <h1 id="hero-heading" className="sr-only">
        علاء الدين لغسيل السيارات المتنقل في دمشق وريف دمشق
      </h1>

      <div className="relative isolate mx-auto w-full overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 hidden scale-110 bg-cover bg-center blur-2xl sm:block"
          style={{
            backgroundImage: "url('/img/photo_2026-12-16_20-05-47.jpg')",
          }}
        />

        <img
          src="/img/photo_2026-12-16_20-05-47.jpg"
          alt="علاء الدين - غسيل سيارات متنقل بالبخار والمياه والفوم"
          width={1080}
          height={720}
          fetchPriority="high"
          loading="eager"
          className="mx-auto block h-auto w-full object-contain sm:max-h-[65svh] lg:max-h-[75svh]"
        />

        {/* <div
          dir="rtl"
          className="absolute inset-x-0 bottom-[15%] z-10 flex items-center justify-center gap-2 px-2 sm:gap-4 sm:px-6"
        >
          <Button
            href={phone ?? undefined}
            disabled={!phone}
            variant="primary"
            size="form"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 3.1a2 2 0 0 1-.6 2.1L7.7 10.2a16 16 0 0 0 6.1 6.1l1.3-1.3a2 2 0 0 1 2.1-.6l3.1.5a2 2 0 0 1 1.7 2Z" />
            </svg>
            اتصال مباشر
          </Button>

          <WhatsAppLink
            fallback={
              <Button variant="outline" disabled>
                واتساب
              </Button>
            }
          />
        </div> */}

      </div>
    </section>
  );
}