"use client";

import { useEffect, useState } from "react";

const navLinks = [
  ["الرئيسية", "#home"],
  ["أنواع الغسيل", "#wash-types"],
  ["باقاتنا وأسعارنا", "#packages"],
  ["من نحن", "#why"],
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 8);
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 flex items-center justify-between border-b border-line px-[max(5vw,16px)] py-2.5 transition-[background-color,box-shadow] duration-200 motion-reduce:transition-none ${
        scrolled ? "bg-[#f5faff]/90 shadow-md backdrop-blur-md" : "bg-[#f5faff]"
      }`}
    >
      <a href="#home" aria-label="العودة إلى الرئيسية">
        <img
          className="block w-[105px] min-[721px]:w-[115px]"
          src="/img/logo.png"
          alt="علاء الدين"
          width={300}
          height={150}
        />
      </a>

      <nav className="hidden items-center gap-4 font-bold min-[721px]:flex min-[950px]:gap-6" aria-label="القائمة الرئيسية">
        {navLinks.map(([label, href]) => (
          <a
            className="rounded-lg px-2 py-2 transition-colors hover:text-brand"
            href={href}
            key={href}
          >
            {label}
          </a>
        ))}
      </nav>

      <a
        className="inline-flex min-h-11 items-center justify-center rounded-full border border-brand bg-brand px-5 py-2.5 text-sm font-bold text-white transition hover:brightness-90 min-[721px]:px-6 min-[721px]:text-base"
        href="#booking"
      >
        احجز غسيلك
      </a>
    </header>
  );
}
