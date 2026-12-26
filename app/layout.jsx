import "@fontsource/tajawal/400.css";
import "@fontsource/tajawal/700.css";
import "@fontsource/tajawal/800.css";
import "./style.css";

export const metadata = {
  metadataBase: new URL("https://alaaaldden.netlify.app"),

  title: "مغسل سيارات متنقل في دمشق وريفها | علاء الدين",

  description:
    "مغسل سيارات متنقل في دمشق وريف دمشق. نصل إلى المنزل أو مكان العمل لغسيل السيارات بالماء والرغوة، والتنظيف الداخلي بالبخار الجاف، والتلميع والواكس. تعرّف على الباقات واحجز موعدك.",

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
    title: "مغسل سيارات متنقل في دمشق وريفها | علاء الدين",
    description:
      "غسيل سيارات متنقل في دمشق وريفها أمام المنزل أو مكان العمل، مع تنظيف داخلي بالبخار الجاف وغسيل خارجي بالرغوة والواكس.",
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
    title: "مغسل سيارات متنقل في دمشق | علاء الدين",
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

