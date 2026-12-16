"use client";

import { useCatalog } from "./CatalogContext";
import { useBooking } from "./BookingContext";
import Carousel from "./Carousel";
import PackageCard from "./PackageCard";

export default function PackageSection() {
  const { choosePackage } = useBooking();
  const { packages } = useCatalog();

  return (
    <section id="packages" className="my-14 min-[721px]:my-24">
      <h2 className="mb-10 text-center text-[clamp(26px,3vw,42px)] font-extrabold">
        اختر الباقة التي <em>تليق بسيارتك</em>
      </h2>
      <Carousel label="تصفّح باقات الغسيل" variant="packages">
        {packages.map((plan) => (
          <PackageCard
            key={plan.id}
            plan={plan}
            onSelect={choosePackage}
          />
        ))}
      </Carousel>
    </section>
  );
}

