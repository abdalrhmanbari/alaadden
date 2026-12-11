const benefits = [
  ["خدمة عند بابك", "منجي لعندك بالموقع اللي بتحدّده.", "map-pin"],
  ["سعر واضح", "بتشوف الخدمات والسعر قبل ما تحجز.", "badge-dollar-sign"],
  ["حجز سهل", "اختار باقتك وموعدك من نفس الصفحة.", "calendar-check"],
];

function BenefitIcon({ type }) {
  const paths = {
    "map-pin": <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    "badge-dollar-sign": <><path d="M12 3 14.5 4l2.7-.1 1.1 2.4 2.2 1.6-.6 2.6.6 2.6-2.2 1.6-1.1 2.4-2.7-.1L12 18l-2.5-.9-2.7.1-1.1-2.4-2.2-1.6.6-2.6-.6-2.6 2.2-1.6 1.1-2.4 2.7.1L12 3Z" /><path d="M14.5 8.5c-.5-.6-1.2-.9-2.2-.9-1.2 0-2 .6-2 1.5 0 2.4 4.3 1 4.3 3.5 0 .9-.8 1.6-2.2 1.6-1 0-1.9-.4-2.5-1.1M12.4 6.5v11" /></>,
    "calendar-check": <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18m-13 5 2 2 4-4" /></>,
  };

  return (
    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-ice text-brand">
      <svg className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {paths[type]}
      </svg>
    </span>
  );
}

export default function Benefits() {
  return (
    <section id="why" className="my-14 min-[721px]:my-20">
      <h2 className="mb-6 text-center text-[clamp(26px,3vw,42px)] font-extrabold">
        ليش تختار <em>علاء الدين؟</em>
      </h2>
      <div className="grid grid-cols-1 gap-3 min-[721px]:grid-cols-3 min-[721px]:gap-6">
        {benefits.map(([title, description, icon]) => (
          <article
            className="flex items-start gap-4 rounded-2xl border border-line bg-white p-4 shadow-[0_6px_20px_#143b650a] transition hover:-translate-y-1 hover:shadow-[0_12px_24px_#143b6515] motion-reduce:transform-none min-[721px]:p-5"
            key={title}
          >
            <BenefitIcon type={icon} />
            <div>
              <h3 className="text-lg font-extrabold">{title}</h3>
              <p className="mt-1.5 leading-7 text-[#536981]">{description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
