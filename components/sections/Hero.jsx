export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="w-full overflow-hidden"
    >

      <picture className="block w-full">
        <source
          media="(min-width: 768px)"
          srcSet="/img/hero-desktop.png"
          width={1915}
          height={821}
        />

        <img
          src="/img/photo_2026-12-16_20-05-47.jpg"
          alt="علاء الدين - خدمة غسيل وتنظيف السيارات المتنقل في دمشق وريفها"
          width={1080}
          height={720}
          fetchPriority="high"
          loading="eager"
          className="block h-auto w-full"
        />
      </picture>

      <div className="mx-auto max-w-[1000px] px-5 py-7 text-center">
        <h1
          id="hero-heading"
          className="text-[clamp(24px,3vw,38px)] font-extrabold text-brand"
        >
          مغسل سيارات متنقل في دمشق وريفها
        </h1>
        <p className="mt-3 text-base leading-8 text-[#536981]">
          وين ما كنت، منوصلك لعندك! خدمات غسيل وتنظيف
          وتلميع السيارات بالبخار والماء والفوم،
          أمام منزلك أو مكان عملك.
        </p>
      </div>
    </section>
  );
}

