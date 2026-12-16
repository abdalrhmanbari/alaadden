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
];

function BenefitIcon({ type }) {
  const paths = {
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

      <div className="grid grid-cols-1 gap-4 min-[721px]:grid-cols-2 lg:grid-cols-6 lg:gap-5">

        {benefits.map(([title, description, icon], index) => (
          <article
            key={title}
            className={`group flex h-full flex-col items-center gap-4 rounded-2xl border border-line bg-white p-5 text-center shadow-[0_6px_20px_#143b650a] transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-[0_12px_30px_#143b6515] motion-reduce:transform-none md:p-6 lg:col-span-2 ${
              index === 3 ? "lg:col-start-2" : ""
            } ${
              index === 4 ? "min-[721px]:col-span-2 lg:col-start-4" : ""
            }`}
          >
            <BenefitIcon type={icon} />

            <h3 className="text-lg font-extrabold">
              {title}
            </h3>

            <p className="leading-[1.9] text-[#536981]">
              {description}
            </p>

          </article>
        ))}

      </div>
    </section>
  );
}
