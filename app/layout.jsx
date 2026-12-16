import "@fontsource/tajawal/400.css";
import "@fontsource/tajawal/700.css";
import "@fontsource/tajawal/800.css";
import "./style.css";

export const metadata = {
  metadataBase: new URL("https://alaaaldden.netlify.app"),

  title: "غسيل سيارات متنقل في دمشق وريفها | علاء الدين Car Wash",

  description:
    "احجز غسيل سيارتك في دمشق وريف دمشق مع علاء الدين. غسيل سيارات متنقل بالبخار والمياه والفوم، تنظيف داخلي وتلميع خارجي لباب بيتك.",

  applicationName: "Aladdin Car Wash",

  icons: {
    icon: "/img/aladdin-tab-icon.png",
  },

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    title: "علاء الدين | غسيل سيارات متنقل في دمشق",
    description:
      "خدمات غسيل السيارات بالبخار والماء والرغوة في دمشق وريفها، أينما كنت وفي الوقت المناسب لك.",
    url: "/",
    siteName: "Aladdin Car Wash",
    locale: "ar_SY",
    type: "website",
    images: [
      {
        url: "/img/photo_2026-12-16_20-05-47.jpg",
        width: 1080,
        height: 720,
        alt: "علاء الدين لغسيل السيارات المتنقل في دمشق",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "علاء الدين | غسيل سيارات متنقل في دمشق",
    description:
      "غسيل وتنظيف وتلميع السيارات في دمشق وريف دمشق.",
    images: ["/img/photo_2026-12-16_20-05-47.jpg"],
  },
};

export default function Layout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
