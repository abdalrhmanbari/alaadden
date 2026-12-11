  import WhatsAppLink from "../WhatsAppLink";

  export default function Hero() {
    return (
      <section aria-labelledby="hero-heading">
        <div className="relative isolate grid min-h-[clamp(32rem,49vw,48rem)] place-items-center overflow-hidden bg-[#edf5fa] max-[48rem]:min-h-[clamp(28rem,125vw,33rem)] max-[48rem]:items-start">
          <img
            className="absolute inset-0 size-full object-cover object-center max-[48rem]:inset-y-[22%] max-[48rem]:h-[78%] max-[48rem]:object-right"
            src="/img/hero-bright.webp"
            alt=""
            fetchPriority="high"
            width={1920}
            height={1080}
          />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,#fff_0%,#fff9_32%,transparent_68%)] max-[48rem]:bg-[linear-gradient(180deg,#fff_20%,#fffffff0_42%,transparent_58%)]" />

          <div className="relative z-10 mx-auto max-w-[52rem] px-4 py-12 text-center max-[48rem]:pt-8">
            <h1
              id="hero-heading"
              className="text-[clamp(2.5rem,5.3vw,5rem)] font-extrabold leading-[1.12] max-[48rem]:text-[clamp(1.95rem,8.5vw,2.5rem)]"
            >
              غسيل سيارتك…
              <br />
              <em className="text-[1.1em]">وين ما كنت</em>
            </h1>
            <p className="mt-4 mb-6 text-[clamp(1.05rem,1.9vw,1.55rem)]">
              منوصل لعندك ومنرجّع لسيارتك لمعتها.
            </p>

            <div className="flex flex-wrap justify-center gap-3">
              <a
               href="#booking"
              className="inline-flex min-h-11 items-center justify-center cursor-pointer rounded-full border-2  border-brand bg-brand px-[clamp(1.1rem,3vw,2.5rem)] py-2.5 font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5  hover:border-[#086BCB] hover:bg-white hover:text-[#086BCB] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-amber-500"
               > احجز الآن
              </a>
              <WhatsAppLink
                fallback={
                  <a
                    className="inline-flex min-h-11 items-center justify-center rounded-full border border-brand bg-white/90 px-[clamp(1.1rem,3vw,2.5rem)] py-2.5 font-bold text-brand transition hover:bg-ice"
                    href="#packages"
                  >
                    شوف الباقات
                  </a>
                }
              />
            </div>
          </div>
        </div>

        <ul
          className="grid grid-cols-3 bg-linear-to-r from-[#deefff] via-[#f6faff] to-[#deefff] px-[max(3vw,8px)] py-[clamp(12px,2vw,30px)] text-center text-[clamp(12px,1.6vw,25px)] font-bold"
          aria-label="مزايا الخدمة"
        >
          {["خدمة متنقلة", "حجز سهل", "عناية بكل التفاصيل"].map((item, index) => (
            <li
              className={`grid place-items-center px-1 ${index > 0 ? "border-s border-[#a7bfd8]" : ""}`}
              key={item}
            >
              {item}
            </li>
          ))}
        </ul>
      </section>
    );
  }
