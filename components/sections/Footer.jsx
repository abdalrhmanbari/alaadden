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
  className="
    flex flex-col gap-5
    rounded-[22px]
    border border-[#dce9f5]
    bg-white/90
    p-4
    shadow-[0_12px_32px_#143b650a]
    sm:p-7
    md:flex-row md:items-center
    md:justify-between md:gap-8
  "
>
  {/* Text */}
  <div className="max-w-2xl text-center md:text-right">
    <p className="mb-2 text-xs font-extrabold tracking-wide text-[#086BCB]">
      عناية متنقلة لسيارتك
    </p>

    <h2
      id="footer-cta-heading"
      className="text-lg font-extrabold leading-[1.6] text-[#17365b] sm:text-2xl"
    >
      هل أنت مستعد لمنح سيارتك العناية التي تستحقها؟
    </h2>

    <p className="mt-2 text-[13px] leading-7 text-[#536981] sm:text-sm">
      اختار نوع الغسيل والباقـة المناسبة، وحدّد موعدك ومكانك بكل سهولة.
    </p>
  </div>

  {/* Buttons */}
  <div
    className="
      grid w-full shrink-0
      grid-cols-2 gap-2
      md:flex md:w-auto md:gap-3
    "
  >
    {/* Booking */}
    <Button
      variant="primary"
      href="#booking"
      className="
        !flex !h-12 !min-w-0 !w-full
        !items-center !justify-center
        !gap-1 !whitespace-nowrap
        !px-2 !text-xs
        sm:!text-sm
        md:!h-auto md:!w-auto md:!px-5
      "
    >
      <span className="whitespace-nowrap">
        احجز غسيلك
      </span>

      <span className="shrink-0" aria-hidden="true">
        ←
      </span>
    </Button>

    {/* WhatsApp */}
    <div
      className="
        min-w-0
        [&>*]:!flex
        [&>*]:!h-12
        [&>*]:!w-full
        [&>*]:!min-w-0
        [&>*]:!items-center
        [&>*]:!justify-center
        [&>*]:!gap-1
        [&>*]:!whitespace-nowrap
        [&>*]:!px-2
        [&>*]:!text-xs
        sm:[&>*]:!text-sm
        md:[&>*]:!h-auto
        md:[&>*]:!w-auto
        md:[&>*]:!px-5
      "
    >
      <WhatsAppLink
        fallback={
          <Button
            variant="outline"
            href="#booking"
            className="!h-12 !w-full !justify-center !whitespace-nowrap !px-2 !text-xs sm:!text-sm md:!h-auto md:!w-auto md:!px-5"
          >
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
              نصلك أينما كنت لنعتني بسيارتك، مع خيارات غسيل تناسب احتياجاتك ووقتك.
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
    <div className="flex items-center justify-center gap-4 py-6" dir="ltr">

    <a
        href="https://www.facebook.com/share/1KmH9Eogkw/?mibextid=wwXIfr"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1877F2] text-white transition-transform duration-300 hover:scale-110"
    >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
            <path d="M14 8h3V4h-3c-3.5 0-5 2-5 5v2H6v4h3v9h4v-9h3l1-4h-4V9c0-.7.3-1 1-1z"/>
        </svg>
    </a>

    <a
        href="https://www.instagram.com/alaaeddin.carwash/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
        className="flex h-12 w-12 items-center justify-center rounded-full text-white transition-transform duration-300 hover:scale-110"
        style={{
            background: "radial-gradient(circle at 30% 107%, #fdf497 0%, #fd5949 45%, #d6249f 60%, #285AEB 90%)"
        }}
    >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="5"/>
            <circle cx="12" cy="12" r="4"/>
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
        </svg>
    </a>

</div>
</footer>
  );
}

