const questions = [
  {
    question: "هل خدمة غسيل السيارات المتنقلة متوفرة في دمشق وريفها؟",
    answer:
      "نعم، الخدمة موجهة إلى دمشق وريف دمشق. أرسل موقعك قبل تثبيت الموعد حتى نؤكد إمكانية الوصول إلى منطقتك.",
  },
  {
    question: "ما أنواع تنظيف السيارات المتوفرة؟",
    answer:
      "تتوفر خيارات للغسيل الخارجي بالماء والرغوة، والتنظيف الداخلي بالبخار الجاف، والغسيل الداخلي والخارجي، إضافة إلى التلميع والواكس بحسب الباقة المختارة.",
  },
  {
    question: "هل أحتاج إلى توفير الماء أو الكهرباء؟",
    answer:
      "سيارة الخدمة مجهزة بخزانات مياه ومولدات كهرباء وأجهزة تنظيف، لذلك لا تحتاج عادةً إلى تجهيز تمديدات ماء أو كهرباء من المنزل.",
  },
  {
    question: "كيف أحجز موعد غسيل السيارة؟",
    answer:
      "اختر نوع الخدمة والباقة المناسبة، ثم أدخل بيانات السيارة وموقعها والموعد المطلوب من نموذج الحجز. يتم تأكيد توفر الموعد والمنطقة قبل تنفيذ الخدمة.",
  },
];

export default function LocalServiceContent() {
  return (
    <section
      className="mx-auto my-14 w-full max-w-[1120px] rounded-[24px] border border-[#dceaf6] bg-white p-5 shadow-[0_12px_28px_#143b6508] sm:p-8 min-[721px]:my-20"
      dir="rtl"
      aria-labelledby="damascus-service-heading"
    >
      <div className="max-w-4xl">
        <p className="mb-2 text-sm font-bold text-[#086BCB]">
          خدمة متنقلة تصل إلى موقعك
        </p>
        <h2
          id="damascus-service-heading"
          className="text-[clamp(25px,3vw,38px)] font-extrabold leading-[1.5] text-[#0D2748]"
        >
          مغسل سيارات متنقل في دمشق وريف دمشق
        </h2>
        <p className="mt-4 text-[15px] leading-8 text-[#536981] sm:text-base">
          إذا كنت تبحث عن مغسل سيارات متنقل في دمشق، يقدّم علاء الدين خدمة
          غسيل وتنظيف السيارة في موقعها، أمام المنزل أو مكان العمل. تشمل
          الخدمة مناطق دمشق وريف دمشق، مع ضرورة تأكيد إمكانية الوصول إلى
          منطقتك والموعد قبل الحجز.
        </p>
        <p className="mt-3 text-[15px] leading-8 text-[#536981] sm:text-base">
          يمكنك اختيار الغسيل الخارجي بالماء والرغوة، أو التنظيف الداخلي
          بالبخار الجاف، أو العناية الداخلية والخارجية مع التلميع والواكس.
          تختلف مدة العمل بحسب الباقة وحالة السيارة، وتظهر المدة التقريبية
          ضمن تفاصيل كل باقة.
        </p>
      </div>

      <div className="mt-8 border-t border-[#e5eef6] pt-6">
        <h3 className="text-xl font-extrabold text-[#0D2748] sm:text-2xl">
          أسئلة شائعة عن غسيل السيارات المتنقل
        </h3>
        <div className="mt-4 divide-y divide-[#e5eef6]">
          {questions.map(({ question, answer }) => (
            <details key={question} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-bold leading-7 text-[#17365b] marker:content-none">
                <span>{question}</span>
                <span
                  aria-hidden="true"
                  className="grid size-7 shrink-0 place-items-center rounded-full bg-[#eaf3fc] text-lg text-[#086BCB] transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-4xl text-sm leading-8 text-[#536981] sm:text-[15px]">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
