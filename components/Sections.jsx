"use client";

import { useEffect, useRef, useState } from "react";
import Carousel from "./Carousel";
import WhatsAppLink from "./WhatsAppLink";

export function Header() {
  const header = useRef(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const element = header.current;
    const root = document.documentElement;
    const updateScroll = () => setScrolled(window.scrollY > 0);
    const updateHeight = () => {
      root.style.setProperty("--navbar-height", `${element.offsetHeight}px`);
    };
    const observer = new ResizeObserver(updateHeight);

    updateScroll();
    updateHeight();
    observer.observe(element);
    window.addEventListener("scroll", updateScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateScroll);
      root.style.removeProperty("--navbar-height");
    };
  }, []);

  return (
    <header ref={header} className={scrolled ? "site-header is-scrolled" : "site-header"}>
      <a href="#home">
        <img className="logo" src="/img/logo.png" alt="علاء الدين" />
      </a>
      <nav aria-label="القائمة الرئيسية">
        <a href="#home">الرئيسية</a>
        <a href="#packages">خدماتنا وأسعارنا</a>
        <a href="#why">من نحن</a>
      </nav>
      <a className="btn" href="#booking">
        احجز غسيلك
      </a>
    </header>
  );
}

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-stage">
        <img
          className="hero-background"
          src="/img/hero-bright.webp"
          alt=""
          fetchPriority="high"
        />
        <div className="hero-copy">
          <h1>
            غسيل سيارتك…
            <br />
            <em>وين ما كنت</em>
          </h1>
          <p>منوصل لعندك ومنرجّع لسيارتك لمعتها.</p>
          <div className="hero-actions">
            <a className="btn hero-book" href="#booking">
              احجز الآن
            </a>
            <WhatsAppLink
              fallback={<a className="btn hero-packages" href="#packages">شوف الباقات</a>}
            />
          </div>
        </div>
      </div>
      <ul className="hero-highlights" aria-label="مزايا الخدمة">
        <li>خدمة متنقلة</li>
        <li>حجز سهل</li>
        <li>عناية بكل التفاصيل</li>
      </ul>
    </section>
  );
}

export function Benefits() {
  return (
    <section id="why">
      <h2>ليش تختار علاء الدين؟</h2>
      <div className="benefits">
        {[
          ["خدمة عند بابك", "منجي لعندك بالموقع اللي بتحدّده."],
          ["سعر واضح", "بتشوف الخدمات والسعر قبل ما تحجز."],
          ["حجز سهل", "اختار باقتك وموعدك من نفس الصفحة."],
        ].map(([title, desc]) => (
          <div key={title}>
            <h3>{title}</h3>
            <p>{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const reviews = [
  { text: "خدمة ممتازة وبالوقت المحدد. التنظيف كان دقيق ومرتب.", image: "exterior" },
  { text: "السيارة صارت نظيفة كأنها جديدة.", image: "hero" },
  { text: "الحجز كان سهل، والفريق وصل لعند البيت.", image: "complete" },
  { text: "تنظيف المقاعد فرّق معي كتير.", image: "interior" },
];

export function Reviews() {
  const [offset, setOffset] = useState(0);
  const [canRotate, setCanRotate] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(min-width: 64rem) and (prefers-reduced-motion: no-preference)");
    const update = () => setCanRotate(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!canRotate || hovering || focused) return;
    const timer = window.setInterval(() => {
      setOffset((current) => (current + 1) % reviews.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [canRotate, hovering, focused]);

  const ordered = [...reviews.slice(offset), ...reviews.slice(0, offset)];
  return (
    <section>
      <h2>آراء الزبائن</h2>
      <div className="lg:hidden">
        <Carousel label="تصفّح آراء الزبائن" variant="reviews">
          {reviews.map((review) => <ReviewCard key={review.text} review={review} />)}
        </Carousel>
      </div>
      <div
        className="hidden lg:block"
        onPointerEnter={() => setHovering(true)}
        onPointerLeave={() => setHovering(false)}
        onFocus={() => setFocused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
        }}
      >
        <div
          className="grid grid-cols-4 gap-[18px] motion-safe:animate-review-shift"
          key={offset}
        >
          {ordered.map((review) => <ReviewCard key={review.text} review={review} />)}
        </div>
        <div className="carousel-dots mt-2" role="group" aria-label="مواضع آراء الزبائن">
          {reviews.map((review, index) => (
            <button
              key={review.text}
              type="button"
              className="grid min-h-11 place-items-center rounded-full"
              aria-label={`انتقل إلى الموضع ${index + 1}`}
              aria-current={index === offset ? "true" : undefined}
              onClick={() => setOffset(index)}
            >
              <span aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function ReviewCard({ review }) {
  return (
    <blockquote className="review-card">
      <img className="review-photo" src={`/img/${review.image}.webp`} alt="" loading="lazy" />
      <p>{review.text}</p>
      <footer>مثال توضيحي</footer>
    </blockquote>
  );
}

export function Footer() {
  return (
    <footer className="end">
      <img className="logo" src="/img/logo.png" alt="علاء الدين" /> مغسلة
      سيارات متنقّلة
    </footer>
  );
}

export function LocationService() {
  return (
    <section className="aladdin-location-v2" aria-label="خدمة غسيل السيارات المتنقلة" dir="rtl">
      <div className="aladdin-location-v2__visual">
        <img
          className="aladdin-location-v2__car"
          src="/images/car-location.webp"
          alt="سيارة مع علامة تحديد الموقع"
          width={360}
          height={360}
          loading="lazy"
        />
      </div>
      <div className="aladdin-location-v2__content">
        <span className="aladdin-location-v2__eyebrow">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>
          خدمة متنقلة
        </span>
        <h2 className="aladdin-location-v2__heading">وين سيارتك اليوم؟</h2>
        <p className="aladdin-location-v2__description">نوصلك لموقعك ونعتني بسيارتك.</p>
        <a className="aladdin-location-v2__cta" href="#booking">
          احجز غسيلك
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5m7 7-7-7 7-7"/></svg>
        </a>
      </div>
    </section>
  );
}
