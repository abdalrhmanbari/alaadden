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
import { CatalogProvider, CatalogGate } from "../components/CatalogContext";
import WashTypes from "../components/WashTypes";
import { BookingProvider } from "../components/BookingContext";

export default function Home() {
  return (
    <CatalogProvider>
    <BookingProvider>
      <Header />
      <main id="home">
        <script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://alaaaldden.netlify.app/#business",
          name: "علاء الدين لغسيل السيارات",
          alternateName: "Aladdin Car Wash",
          url: "https://alaaaldden.netlify.app/",
          description:
            "خدمات غسيل وتنظيف وتلميع السيارات المتنقلة في دمشق وريف دمشق",
          areaServed: [
            {
              "@type": "City",
              name: "دمشق",
            },
            {
              "@type": "AdministrativeArea",
              name: "ريف دمشق",
            },
          ],
        },
        {
          "@type": "WebSite",
          "@id": "https://alaaaldden.netlify.app/#website",
          url: "https://alaaaldden.netlify.app/",
          name: "علاء الدين Car Wash",
          inLanguage: "ar",
          publisher: {
            "@id": "https://alaaaldden.netlify.app/#business",
          },
        },
        {
          "@type": "Service",
          name: "غسيل سيارات متنقل في دمشق وريف دمشق",
          serviceType: "Mobile Car Wash",
          provider: {
            "@id": "https://alaaaldden.netlify.app/#business",
          },
          areaServed: [
            {
              "@type": "City",
              name: "دمشق",
            },
            {
              "@type": "AdministrativeArea",
              name: "ريف دمشق",
            },
          ],
          description:
            "غسيل سيارات بالبخار والمياه والفوم وتنظيف داخلي وتلميع خارجي في موقع العميل.",
          url: "https://alaaaldden.netlify.app/",
        },
      ],
    }).replace(/</g, "\\u003c"),
  }}
/>
        <Hero />
        <SteamCleaning />
        <div className="mx-auto w-full max-w-[1260px] px-[18px] min-[721px]:px-[5%]">
          <WashTypes />
          <CatalogGate><PackageSection /></CatalogGate>
          <LocationService />
          <Benefits />
          <Comparison before="/img/before.webp" after="/img/after.webp" />
          <Reviews />
          <CatalogGate booking><BookingWizard /></CatalogGate>
        </div>
      </main>
      <Footer />
      <WhatsAppLink floating />
    </BookingProvider>
    </CatalogProvider>
  );
}

