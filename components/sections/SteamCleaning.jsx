import Button from "../ui/Button";

export default function SteamCleaning() {
  return (
    <section
      id="steam-cleaning"
      dir="rtl"
      aria-labelledby="steam-heading"
      className="bg-linear-to-b from-[#EAF3FC] to-white py-12 md:py-20"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 md:grid-cols-2 md:gap-14">

        {/* النص */}
        <div className="order-1 md:order-1">

          <span className="mb-3 inline-block rounded-full bg-[#EAF3FC] px-4 py-2 text-sm font-bold text-[#0869C8]">
            سرّ تميّزنا
          </span>

          <h2
            id="steam-heading"
            className="text-[clamp(1.8rem,3.2vw,3rem)] font-extrabold leading-tight text-[#0D2748]"
          >
            مو مجرد غسيل...
            <span className="mt-2 block text-[#0869C8]">
              عناية بمستوى استثنائي!
            </span>
          </h2>

          <div className="mt-6 space-y-4 text-[clamp(1rem,1.3vw,1.15rem)] leading-[1.9] text-[#526174]">

            <p>
              انسى المغاسل التقليدية، الرطوبة، والروائح المزعجة!
              في «علاء الدين غسيل متنقل» سر تميّزنا هو قوة
              <strong className="text-[#0869C8]">
                {" "}البخار الجاف{" "}
              </strong>
              من الداخل والـ
              <strong className="text-[#0869C8]">
                {" "}Snow Foam{" "}
              </strong>
              والواكس من الخارج!
            </p>

            <p>
              نحرص على تنظيف مقصورة سيارتك دون إغراقها بالماء؛
              شغلنا الداخلي بيعتمد على تقنيات البخار الجاف
              عالي الحرارة لتنظيف الأوساخ والمساعدة على
              التعقيم، مع مراعاة الفرش والمكونات الكهربائية
              وتقليل الرطوبة.
            </p>

            <p>
              نصلك أينما كنت، سواء في المنزل أو مكان العمل، في الوقت الذي
              بناسبك، بسيارة مجهزة بالكامل بخزانات مياه،
              ومولدات كهرباء، وأجهزة البخار ومواد التلميع
              والواكس.
            </p>

          </div>

          <div className="mt-7">
            <p className="mb-4 text-lg font-bold text-[#0D2748]">
              اختر الباقة التي تليق بسيارتك
            </p>

            <Button href="#packages" variant="primary">
              اكتشف باقاتنا
            </Button>
          </div>

        </div>

        {/* الصورة */}
        <div className="relative order-2 md:order-2">

          <div className="absolute -inset-2 rounded-[2rem] bg-[#EAF3FC]" />

          <div className="relative overflow-hidden rounded-[1.5rem] shadow-xl">
            <img
              src="/img/section-2.jpg"
              alt="تنظيف فرش السيارة الداخلي باستخدام البخار الجاف"
              loading="lazy"
              decoding="async"
              width={1000}
              height={1200}
              className="aspect-[4/3] w-full object-cover md:aspect-[4/5]"
            />

            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[#0D2748]/90 to-transparent p-6 pt-16 text-white">
              <p className="text-xl font-extrabold">
                قوة البخار... بتصنع الفرق
              </p>
              <p className="mt-1 text-sm text-white/90">
                نظافة أعمق وعناية بأدق التفاصيل
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}