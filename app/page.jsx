"use client";
import { useState } from "react";
import { packages } from "./packages";
import {
  Header,
  Hero,
  LocationService,
  Benefits,
  Reviews,
  Footer,
} from "../components/Sections";
import Carousel from "../components/Carousel";
import Comparison from "../components/Comparison";
import PackageCard from "../components/PackageCard";
import WhatsAppLink from "../components/WhatsAppLink";
import BookingWizard from "../components/BookingWizard";

export default function Home() {
  const [selected, select] = useState("complete");
  const [step, setStep] = useState(0);
  function choosePackage(id) {
    select(id);
    setStep(0);
  }
  return (
    <>
      <Header />
      <main id="home">
        <Hero />
        <div className="wrap">
          <LocationService />
          <section id="packages">
            <h2>
              باقات <em>الغسيل</em>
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
          <Benefits />
          <Comparison before="/img/before.webp" after="/img/after.webp" />
          <Reviews />
          <BookingWizard
            selected={selected}
            select={select}
            step={step}
            setStep={setStep}
          />
        </div>
      </main>
      <Footer />
      <WhatsAppLink floating />
    </>
  );
}
