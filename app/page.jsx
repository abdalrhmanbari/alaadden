import {
  Header,
  Hero,
  SteamCleaning,
  LocationService,
  Benefits,
  Reviews,
  Footer,
} from "../components/sections";
import Comparison from "../components/Comparison";
import WhatsAppLink from "../components/WhatsAppLink";
import BookingWizard from "../components/BookingWizard";
import PackageSection from "../components/PackageSection";
import WashTypes from "../components/WashTypes";
import { BookingProvider } from "../components/BookingContext";

export default function Home() {
  return (
    <BookingProvider>
      <Header />
      <main id="home">
        <Hero />
        <SteamCleaning />
        <div className="mx-auto w-full max-w-[1260px] px-[18px] min-[721px]:px-[5%]">
          <WashTypes />
          <PackageSection />
          <LocationService />
          <Benefits />
          <Comparison before="/img/before.webp" after="/img/after.webp" />
          <Reviews />
          <BookingWizard />
        </div>
      </main>
      <Footer />
      <WhatsAppLink floating />
    </BookingProvider>
  );
}

