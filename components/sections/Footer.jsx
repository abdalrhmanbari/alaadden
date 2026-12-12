import Button from "../ui/Button";

import WhatsAppLink from "../WhatsAppLink";

const quickLinks = [
  ["الرئيسية", "#home"],
  ["أنواع الغسيل", "#wash-types"],
  ["الباقات والأسعار", "#packages"],
  ["من نحن", "#why"],
  ["احجز غسيلك", "#booking"],
];

const services = [
  "غسيل خارجي",
  "تنظيف داخلي",
  "غسيل داخلي وخارجي",
  "تنظيف عميق بالبخار",
];

const linkClass =
  "group inline-flex w-fit items-center gap-2 rounded-md text-sm text-[#536981] transition-colors duration-200 hover:text-[#086BCB] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#086BCB]";

export default function Footer() {
  return (
    <footer
      className="relative mt-20 overflow-hidden border-t border-[#dce8f2] bg-[#f4f9fd] text-[#17365b]"
      dir="rtl"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-[#8bbde8] to-transparent" />

      <div className="mx-auto max-w-[1260px] px-5 pb-5 pt-10 sm:px-8 sm:pt-14">

        {/* Booking CTA */}
        <section
          aria-labelledby="footer-cta-heading"
          className="flex flex-col gap-5 rounded-[24px] border border-[#dce9f5] bg-white/85 p-5 shadow-[0_12px_32px_#143b650a] sm:p-7 md:flex-row md:items-center md:justify-between md:gap-8"
        >
          <div className="max-w-2xl">
            <p className="mb-2 text-xs font-extrabold tracking-wide text-[#086BCB]">
              عناية متنقلة لسيارتك
            </p>

            <h2
              id="footer-cta-heading"
              className="text-xl font-extrabold leading-snug text-[#17365b] sm:text-2xl"
            >
              جاهز تعطي سيارتك العناية اللي بتستحقها؟
            </h2>

            <p className="mt-2 text-sm leading-7 text-[#536981]">
              اختار نوع الغسيل والباقـة المناسبة، وحدّد موعدك ومكانك بكل سهولة.
            </p>
          </div>


<div className="flex w-full shrink-0 flex-row flex-nowrap items-center gap-2 md:w-auto md:gap-3">
  <div className="min-w-0 flex-1 md:flex-none">
<Button
  variant="primary"
  href="#booking"
  className="w-full justify-center whitespace-nowrap text-sm px-3 md:w-auto md:px-5"
>
  احجز غسيلك
  <span className="shrink-0" aria-hidden="true">←</span>
</Button>
  </div>

  <div className="min-w-0 flex-1 md:flex-none [&>*]:w-full [&>*]:justify-center md:[&>*]:w-auto">
    <WhatsAppLink
      fallback={
        <Button
          variant="outline"
          href="#booking"
  className="w-full justify-center whitespace-nowrap text-sm px-3 md:w-auto md:px-5"        >
          تواصل معنا
        </Button>
      }
    />
  </div>

</div>

        </section>

        {/* Footer Content */}
        <div className="grid grid-cols-1 gap-9 py-10 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-10 lg:grid-cols-[1.4fr_0.8fr_1fr] lg:gap-14 lg:py-14">

          {/* Brand */}
          <div className="min-w-0">
            <a
              className="mb-4 inline-flex w-fit items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#086BCB]"
              href="#home"
              aria-label="العودة إلى الرئيسية"
            >
              <img
                className="block h-auto w-32 object-contain sm:w-36"
                src="/img/logo.png"
                alt="علاء الدين"
                width={300}
                height={150}
                loading="lazy"
                decoding="async"
              />
            </a>

            <h3 className="mb-2 text-base font-extrabold text-[#17365b]">
              علاء الدين لغسيل السيارات المتنقل
            </h3>

            <p className="max-w-sm text-sm leading-7 text-[#536981]">
              منوصلك لعندك لتعتني بسيارتك وين ما كنت، بخيارات غسيل تناسب احتياجك ووقتك.
            </p>

            <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#d7e8f7] bg-white/75 px-3 py-1.5 text-xs font-bold text-[#086BCB]">
              <span
                className="size-2 rounded-full bg-[#1eae68]"
                aria-hidden="true"
              />
              خدمة غسيل سيارات متنقلة
            </span>
          </div>

          {/* Quick Links */}
          <nav aria-label="روابط سريعة">
            <h3 className="mb-5 text-base font-extrabold text-[#17365b]">
              روابط سريعة
            </h3>

            <ul className="grid gap-3">
              {quickLinks.map(([label, href]) => (
                <li key={href}>
                  <a className={linkClass} href={href}>
                    <span
                      className="size-1.5 rounded-full bg-[#8bbde8] transition-colors group-hover:bg-[#086BCB]"
                      aria-hidden="true"
                    />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <div>
            <h3 className="mb-5 text-base font-extrabold text-[#17365b]">
              أنواع الغسيل
            </h3>

            <ul className="grid gap-3">
              {services.map((service) => (
                <li key={service}>
                  <a className={linkClass} href="#wash-types">
                    <span
                      className="size-1.5 rounded-full bg-[#8bbde8] transition-colors group-hover:bg-[#086BCB]"
                      aria-hidden="true"
                    />
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Copyright */}
        <div className="flex flex-col items-center justify-between gap-2 border-t border-[#dce8f2] pt-5 text-center text-xs text-[#71849a] sm:flex-row sm:text-right">
          <p>
            © {new Date().getFullYear()} علاء الدين. جميع الحقوق محفوظة.
          </p>

          <p>غسيل سيارات متنقّل بعناية واهتمام.</p>
        </div>

      </div>
    </footer>
  );
}
