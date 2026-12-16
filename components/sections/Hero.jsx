export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="w-full overflow-hidden"
    >
      <h1 id="hero-heading" className="sr-only">
        علاء الدين لغسيل السيارات المتنقل
      </h1>

      <picture className="block w-full">
        <source
          media="(min-width: 768px)"
          srcSet="/img/hero-desktop.png"
          width={1915}
          height={821}
        />

        <img
          src="/img/photo_2026-12-16_20-05-47.jpg"
          alt="علاء الدين لغسيل السيارات المتنقل"
          width={1080}
          height={720}
          fetchPriority="high"
          loading="eager"
          className="block h-auto w-full"
        />
      </picture>
    </section>
  );
}