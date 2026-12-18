const washTypes = [
  {
      title: "الغسيل الداخلي الخارجي ( vip )",
    description: "غسيل VIP متكامل بالبخار يشمل الكراسي والمحرك والداخل والخارج، مع تنظيف وتعقيم وتلميع لكل التفاصيل، تكيس داخلي كامل ، لتعود سيارتك كأنها جديدة تماماً. ",
    image: "/img/wash-types/service_1.jpeg",
    width: 640,
    height: 480,
  },
  {
    title: "الغسيل الداخلي الخارجي",
    description: "غسيل داخلي وخارجي شامل، مع تعقيم المقصورة بالبخار وتنظيف وتلميع التفاصيل، لنظافة وانتعاش يليق بسيارتك.",
    image: "/img/wash-types/service_2.jpeg",
    width: 1024,
    height: 936,
  },
  {
    title: "الغسيل الداخلي",
    description: "تنظيف داخلي شامل مع تعقيم بالبخار، تنظيف وتلميع كامل تفاصيل المقصورة وتعطيرها برائحة منعشة تدوم.",
    image: "/img/wash-types/service_3.jpg",
    width: 900,
    height: 400,
    fit: "contain",
  },
  {
    title: "الغسيل الخارجي",
    description: "غسيل خارجي شامل مع تنظيف وتلميع الهيكل والدواليب والشبابيك، وطبقة واكس فاخرة تمنح سيارتك لمعاناً براقاً وحماية للطلاء.",
    image: "/img/wash-types/service_4.jpg",
    width: 2048,
    height: 868,
    fit: "contain",
  },
];

export default function WashTypes() {
  return (
    <section
      id="wash-types"
      className="my-14 text-center min-[721px]:my-20"
      aria-labelledby="wash-types-heading"
    >
      <div className="mx-auto mb-6 max-w-[720px]">
        <p className="mb-2 text-[13px] font-extrabold text-brand">
          عناية تناسب سيارتك
        </p>
        <h2
          id="wash-types-heading"
          className="mb-2 text-[clamp(24px,3.2vw,40px)] font-extrabold leading-[1.35] text-balance"
        >
          اختار نوع <em>الغسيل</em> المناسب لسيارتك
        </h2>
        <p className="text-[clamp(14px,1.5vw,17px)] leading-[1.75] text-[#536981]">
          من الغسيل الخارجي للعناية العميقة، تعرّف على أنواع الغسيل قبل ما تختار باقتك.
        </p>
      </div>

      <div className="mx-auto grid max-w-[1080px] grid-cols-1 sm:grid-cols-2 items-stretch gap-3 min-[721px]:gap-5">
        {washTypes.map((item) => (
          <article
            className="flex min-w-0 flex-col overflow-hidden rounded-[14px] border border-line bg-white text-right shadow-[0_6px_22px_#143b6510] transition duration-200 hover:-translate-y-1 hover:shadow-[0_12px_28px_#143b6520] motion-reduce:transform-none min-[721px]:rounded-[18px]"
            key={item.title}
          >
<div className="relative isolate grid aspect-video place-items-center overflow-hidden bg-ice">
                {/* {item.fit === "contain" && (
                <img
                  src={item.image}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 size-full scale-110 object-cover opacity-50 blur-xl"
                  loading="lazy"
                  decoding="async"
                />
              )} */}
              <img
                src={item.image}
                alt={item.title}
                width={item.width}
                height={item.height}
                loading="lazy"
                decoding="async"
className="relative z-10 size-full object-cover object-center"              />
            </div>
            <div className="flex-1 p-3 min-[721px]:p-4">
              <h3 className="mb-1.5 text-base font-extrabold leading-snug min-[721px]:text-xl">
                {item.title}
              </h3>
              <p className="text-[13px] leading-[1.7] text-[#536981] min-[721px]:text-base">
                {item.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
