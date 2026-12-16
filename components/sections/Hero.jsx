import Button from "../ui/Button";
  import WhatsAppLink from "../WhatsAppLink";

  export default function Hero() {
    return (
      <section aria-labelledby="hero-heading">
        <div className="relative isolate grid min-h-[clamp(27rem,42vw,40rem)] place-items-center overflow-hidden bg-[#edf5fa] max-[48rem]:min-h-[clamp(25rem,110vw,29rem)] max-[48rem]:items-start">
          <img
            className="absolute inset-0 size-full object-cover object-center max-[48rem]:inset-y-[22%] max-[48rem]:h-[78%] max-[48rem]:object-right"
            src="/img/hero-bright.webp"
            alt=""
            fetchPriority="high"
            width={1920}
            height={1080}
          />
<div className="pointer-events-none absolute inset-0
  bg-[radial-gradient(ellipse_at_center,#fff_0%,#fff9_40%,transparent_80%)]
  max-[48rem]:bg-[linear-gradient(180deg,#fff_15%,#fffffff0_35%,#ffffffb3_55%,transparent_85%)]"
/>
          <div className="relative z-10 mx-auto max-w-[52rem] px-4 py-10 text-center max-[48rem]:pt-6">
           
<h1
  id="hero-heading"
  dir="rtl"
  className="mx-auto max-w-[52rem] font-extrabold leading-[1.25]"
>
  <span className="block text-balance text-[clamp(1.7rem,4.2vw,3.8rem)]">
    وين ما بدك، وإيمت ما بدك
  </span>

  <span className="mt-3 block text-balance text-[clamp(1.2rem,2.7vw,2.4rem)]">
    بالوقت المناسب..
    {" "}
    <span className="font-black text-[#1675a9]">
      اطلب وتمنّى!
    </span>
  </span>

  <span className="mx-auto mt-4 block max-w-[38rem] text-balance text-[clamp(1rem,1.8vw,1.5rem)] font-medium leading-[1.65]">
    ونحن منوصّل فخامة الغسيل والتنظيف بالبخار لباب بيتك!
  </span>
</h1>

 

<div className="mt-6 flex flex-wrap justify-center gap-3 md:mt-12">              <Button
               href="#booking"
              variant="primary"
               > احجز الآن
              </Button>
              <WhatsAppLink
                fallback={
                  <Button
                    variant="outline"
                    href="#packages"
                  >
                    شوف الباقات
                  </Button>
                }
              />
            </div>
          </div>
        </div>

      </section>
    );
  }

