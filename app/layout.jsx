import "@fontsource/tajawal/400.css";
import "@fontsource/tajawal/700.css";
import "@fontsource/tajawal/800.css";
import "./style.css";

export const metadata = {
  icons: { icon: "/img/aladdin-tab-icon.png" },
  title: "علاء الدين | غسيل سيارات متنقل",
  description: "اختار باقة الغسيل وحدّد موقعك وموعدك.",
};

export default function Layout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
