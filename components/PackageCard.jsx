
export default function PackageCard({ plan, onSelect }) {
  const image = `/img/${plan.image || plan.id}.webp`;
  const isPopular = Boolean(plan.isPopular);

  return (
    <article
      className={`relative flex h-full flex-col rounded-[20px] bg-white transition-all duration-200 hover:-translate-y-1 ${
        isPopular
          ? "border-2 border-brand shadow-[0_8px_28px_#086BCB26] hover:shadow-[0_12px_32px_#086BCB35]"
          : "border border-line shadow-[0_6px_22px_#143b6510] hover:shadow-[0_12px_30px_#143b6520]"
      }`}
    >
      {isPopular && (
        <span className="absolute -top-3 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full bg-brand px-5 py-1.5 text-xs font-extrabold text-white shadow-md">
          ★ الأكثر طلباً
        </span>
      )}

      <div className="overflow-hidden rounded-t-[18px]">
        <img
          src={image}
          alt={plan.name}
          width={900}
          height={500}
          loading="lazy"
          decoding="async"
          className="aspect-[1.8] w-full object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col p-4 min-[721px]:p-5">
        <h3 className="text-center text-xl font-extrabold">
          {plan.name}
        </h3>


        <div className="my-2 flex items-baseline justify-center gap-2 text-center">
          <strong className="text-[32px] font-extrabold text-brand" dir="ltr">
            ${plan.price}
          </strong>

          {plan.old && (
            <del className="text-sm text-slate-500" dir="ltr">
              ${plan.old}
            </del>
          )}
        </div>

        <ul className="my-2 space-y-1.5">
          {plan.services.slice(0, 2).map((service) => (
            <li
              className="before:me-2 before:text-brand before:content-['✓']"
              key={service}
            >
              {service}
            </li>
          ))}
        </ul>

        <details className="mb-5">
          <summary className="cursor-pointer font-bold text-brand">
            عرض كل الخدمات
          </summary>

          <ul className="mt-2 space-y-1.5">
            {plan.services.slice(2).map((service) => (
              <li
                className="before:me-2 before:text-brand before:content-['✓']"
                key={service}
              >
                {service}
              </li>
            ))}
          </ul>
        </details>

        {!plan.example && (
          <a
            className={`mt-auto inline-flex min-h-11 items-center justify-center rounded-[10px] border px-6 py-2.5 font-bold transition-all duration-200 hover:brightness-90 ${
              isPopular
                ? "border-brand bg-brand text-white"
                : "border-[#17365b] bg-white text-[#17365b] hover:border-brand hover:bg-brand hover:text-white"
            }`}
            href="#booking"
            onClick={() => onSelect(plan.id)}
          >
            حجز الخدمة
          </a>
        )}
      </div>
    </article>
  );
}
