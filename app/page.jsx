import { createClient } from "@supabase/supabase-js";
import { packages as originalPackages } from "./packages";

import {
  Header,
  Hero,
  SteamCleaning,
  LocationService,
  Benefits,
  Footer,
} from "../components/sections";
import Comparison from "../components/Comparison";
import WhatsAppLink from "../components/WhatsAppLink";
import BookingWizard from "../components/BookingWizard";
import PackageSection from "../components/PackageSection";
import { CatalogProvider, CatalogGate } from "../components/CatalogContext";
import WashTypes from "../components/WashTypes";
import LocalServiceContent from "../components/sections/LocalServiceContent";
import { BookingProvider } from "../components/BookingContext";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

async function getInitialCatalog() {
  try {
    const db = createClient(
      process.env.SUPABASE_URL,
      process.env.SUPABASE_SECRET_KEY,
      {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
        },
      }
    );

    const [prices, settings] = await Promise.all([
      db.from("package_prices")
        .select("package_id,price,old_price"),

      db.from("site_settings")
        .select("booking_enabled,vacation_mode,opening_time,closing_time")
        .eq("id", 1)
        .single(),
    ]);

    if (prices.error || settings.error || !settings.data) {
      return null;
    }

    const pricesOld = new Map(prices.data.map(p => [p.package_id, p.old_price]));
    const priceMap = new Map(
      prices.data.map((p) => [
        p.package_id,
        Number(p.price),
      ])
    );

    const packages = originalPackages.map((plan) => {
      const price = priceMap.get(plan.id);

      if (!Number.isFinite(price) || price <= 0) {
        throw new Error("Invalid price");
      }

      return {
        ...plan,
        price,
        old: (() => { const old = Number(pricesOld.get(plan.id)); return Number.isFinite(old) && old > price ? old : undefined; })(),
      };
    });

    return {
      packages,
      settings: settings.data,
      error: false,
    };

  } catch {
    return null;
  }
}

export default async function Home() {
  const initialCatalog = await getInitialCatalog();
  return (
    <CatalogProvider initialCatalog={initialCatalog}>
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
                  "@type": "AutoWash",
                  "@id": "https://alaaaldden.netlify.app/#business",
                  name: "علاء الدين لغسيل السيارات المتنقل",
                  alternateName: "Aladdin Car Wash",
                  url: "https://alaaaldden.netlify.app/",
                  image: "https://alaaaldden.netlify.app/img/photo_2026-12-16_20-05-47.jpg",
                  logo: "https://alaaaldden.netlify.app/img/logo.png",
                  description:
                    "خدمة غسيل وتنظيف وتلميع السيارات المتنقلة في دمشق وريف دمشق، أمام المنزل أو مكان العمل.",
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
                  sameAs: [
                    "https://www.instagram.com/alaaeddin.carwash/",
                  ],
                },
                {
                  "@type": "WebSite",
                  "@id": "https://alaaaldden.netlify.app/#website",
                  url: "https://alaaaldden.netlify.app/",
                  name: "علاء الدين لغسيل السيارات",
                  inLanguage: "ar-SY",
                  publisher: {
                    "@id": "https://alaaaldden.netlify.app/#business",
                  },
                },
                {
                  "@type": "Service",
                  "@id": "https://alaaaldden.netlify.app/#mobile-car-wash-service",
                  name: "غسيل سيارات متنقل في دمشق وريف دمشق",
                  serviceType: [
                    "غسيل سيارات متنقل",
                    "تنظيف داخلي بالبخار الجاف",
                    "غسيل خارجي بالرغوة والواكس",
                    "تلميع السيارات",
                  ],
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
                    "غسيل وتنظيف السيارات في موقع العميل، أمام المنزل أو مكان العمل، بحسب المنطقة والموعد المتاح.",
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
          <LocalServiceContent />
          <Benefits />
          <Comparison before="/img/befor-after/before.jpg" after="/img/befor-after/after.jpg" />
          <CatalogGate booking><BookingWizard /></CatalogGate>
        </div>
      </main>
      <Footer />
      <WhatsAppLink floating />
    </BookingProvider>
    </CatalogProvider>
  );
}


