"use client";

import { useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import CarouselDots from "../ui/CarouselDots";

const benefits = [
  [
    "مرونة تامة بالمواعيد والمكان",
    "نصلك أينما كنت وفي الوقت المناسب لك، سواء في المنزل أو مكان العمل أو أي موقع في دمشق وريفها.",
    "calendar-clock",
  ],
  [
    "رطوبة أقل وبدون ريحة كمكمة",
    "تنظيف داخلي بالبخار الجاف مع رطوبة منخفضة وسرعة في الجفاف، دون إغراق الأقمشة بالماء.",
    "wind",
  ],
  [
    "لمعة وحماية تدوم",
    "الـ Snow Foam مع الواكس الخارجي بيساعدوا بالحفاظ على بريق دهان سيارتك لفترة أطول.",
    "sparkles",
  ],
  [
    "عناية بالكهرباء والطلاء",
    "منستخدم مواد وتقنيات مخصصة للسيارات، مع مراعاة الشاشات والحساسات والمكونات الكهربائية.",
    "shield-check",
  ],
  [
    "استقلالية 100%",
    "سيارتنا مجهزة بالكامل بالماء والكهرباء وأجهزة التنظيف. ما منحتاج منك أي تمديدات، بس اطلب وتمنّى والباقي علينا!",
    "truck",
  ],
  [
    "عناية بدون تنازلات",
    "لا خدوش، لا إهمال، لا شغل عالسريع… عناية بكل تفصيل.",
    "shield-check",
  ],
  [
    "جودة بلا مساومة",
    "معدات احترافية ومواد عالية الجودة، لأن سيارتك بتستاهل الأفضل.",
    "sparkles",
  ],
  [
    "اختيارات مدروسة",
    "مو أي مواد ومو أي أجهزة… كل تفصيل مختار بعناية.",
    "badge-check",
  ],
  [
    "تقنيات تنظيف متطورة",
    "تقنيات بخار متطورة، ومعدات متخصصة لتنظيف أدق التفاصيل.",
    "wind",
  ],
];

function BenefitIcon({ type }) {
  const paths = {
    "badge-check": (
      <>
        <path d="M12 2l3 3 4 .5.5 4 3 2.5-3 3-.5 4-4 .5-3 3-3-3-4-.5-.5-4-3-3 3-2.5.5-4 4-.5Z" />
        <path d="m8 12 3 3 5-6" />
      </>
    ),

    "calendar-clock": (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18" />
        <circle cx="12" cy="15.5" r="3.5" />
        <path d="M12 13.5v2l1.5 1" />
      </>
    ),

    "wind": (
      <>
        <path d="M3 8h13a3 3 0 1 0-3-3" />
        <path d="M2 12h18a2 2 0 1 1-2 2" />
        <path d="M4 16h9a3 3 0 1 1-3 3" />
      </>
    ),

    "sparkles": (
      <>
        <path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3Z" />
        <path d="M5 3v4M3 5h4M19 17v4M17 19h4" />
      </>
    ),

    "shield-check": (
      <>
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),

    "truck": (
      <>
        <rect x="2" y="4" width="13" height="13" rx="2" />
        <path d="M15 8h4l3 4v5h-7" />
        <circle cx="7" cy="18" r="2" />
        <circle cx="18" cy="18" r="2" />
      </>
    ),
  };

  return (
    <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-ice text-brand transition-transform duration-300 group-hover:scale-110 motion-reduce:transform-none">
      <svg
        className="size-7"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {paths[type]}
      </svg>
    </span>
  );
}

export default function Benefits() {
  const [active, setActive] = useState(0);

  const autoScroll = useRef(
    AutoScroll({
      speed: 0.8,
      startDelay: 1500,
      direction: "forward",
      stopOnInteraction: false,
      stopOnMouseEnter: true,
      stopOnFocusIn: true,
      breakpoints: {
        "(prefers-reduced-motion: reduce)": {
          active: false,
        },
      },
    })
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      direction: "rtl",
      align: "start",
      dragFree: true,
      slidesToScroll: 1,
    },
    [autoScroll.current]
  );

  useEffect(() => {
    if (!emblaApi) return;

    const sync = () => {
      setActive(emblaApi.selectedScrollSnap());
    };

    sync();

    emblaApi.on("select", sync);
    emblaApi.on("reInit", sync);

    return () => {
      emblaApi.off("select", sync);
      emblaApi.off("reInit", sync);
    };
  }, [emblaApi]);

  function selectDot(index) {
    if (!emblaApi) return;

    const plugin = emblaApi.plugins().autoScroll;

    plugin?.stop();
    emblaApi.scrollTo(index);

    if (!window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches) {
      plugin?.play(2500);
    }
  }

  return (
    <section
      id="why"
      dir="rtl"
      aria-labelledby="why-heading"
      className="my-12 min-[721px]:my-16"
    >
      <div className="mx-auto mb-8 max-w-3xl text-center">

        <span className="mb-3 inline-block rounded-full bg-ice px-4 py-2 text-sm font-bold text-brand">
          الفرق بالتفاصيل
        </span>

        <h2
          id="why-heading"
          className="text-[clamp(24px,3vw,40px)] font-extrabold leading-[1.4]"
        >
          ليش <em>علاء الدين غسيل متنقل</em>
          <span className="block">
            هو الخيار الأذكى لسيارتك؟
          </span>
        </h2>
      </div>

      <div
        ref={emblaRef}
        className="overflow-hidden"
      >
        <div className="flex items-stretch cursor-grab active:cursor-grabbing [touch-action:pan-y_pinch-zoom] py-4">

          {benefits.map(([title, description, icon]) => (
            <div
              key={title}
              className="
                flex min-w-0 shrink-0
                basis-[calc(100%_-_28px)]
                box-border px-2
                min-[601px]:basis-1/2
                min-[951px]:basis-1/3
                min-[951px]:px-[10px]
              "
            >
              <article
                className="
                  group flex h-full w-full flex-col
                  items-center gap-4
                  rounded-2xl border border-line
                  bg-white p-5 text-center
                  shadow-[0_6px_20px_#143b650a]
                  transition-colors duration-300
                  hover:border-brand md:p-6
                "
              >
                <BenefitIcon type={icon} />

                <h3 className="text-lg font-extrabold">
                  {title}
                </h3>

                <p className="leading-[1.9] text-[#536981]">
                  {description}
                </p>
              </article>
            </div>
          ))}

        </div>
      </div>

      <CarouselDots
        count={benefits.length}
        current={active}
        onChange={selectDot}
        label="ليش علاء الدين"
      />

</section>
  );
}
