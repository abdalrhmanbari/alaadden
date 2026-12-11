"use client";

import { Children, useEffect, useRef, useState } from "react";

export default function Carousel({ label, variant = "default", children }) {
  const track = useRef(null);
  const items = Children.toArray(children);
  const [position, setPosition] = useState({ current: 0, last: 0 });
  const isPackages = variant === "packages";

  function metrics() {
    const element = track.current;
    if (!element) return { element: null, distance: 1, max: 0 };

    const first = element.firstElementChild;
    const gap = Number.parseFloat(getComputedStyle(element).columnGap) || 0;

    return {
      element,
      distance: (first?.getBoundingClientRect().width || 1) + gap,
      max: Math.max(0, element.scrollWidth - element.clientWidth),
    };
  }

  function update() {
    const { element, distance, max } = metrics();
    if (!element) return;

    const last = Math.ceil(Math.max(0, max - 1) / distance);
    const viewport = element.getBoundingClientRect();
    const isRtl = getComputedStyle(element).direction === "rtl";
    const viewportStart = isRtl ? viewport.right : viewport.left;
    let current = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    Array.from(element.children).forEach((child, index) => {
      const rect = child.getBoundingClientRect();
      const childStart = isRtl ? rect.right : rect.left;
      const distanceFromStart = Math.abs(childStart - viewportStart);

      if (distanceFromStart < closestDistance) {
        closestDistance = distanceFromStart;
        current = index;
      }
    });

    current = Math.min(last, current);
    setPosition((previous) =>
      previous.current === current && previous.last === last
        ? previous
        : { current, last },
    );
  }

  useEffect(() => {
    const element = track.current;
    if (!element) return undefined;

    const observer = new ResizeObserver(update);
    observer.observe(element);
    Array.from(element.children).forEach((child) => observer.observe(child));
    update();

    return () => observer.disconnect();
  }, []);

  function go(index) {
    const { element } = metrics();
    if (!element) return;

    const target = Math.max(0, Math.min(position.last, index));
    element.children[target]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "start",
    });
  }

  return (
    <div className="relative min-w-0" role="group" aria-label={label}>
      <div className={`relative min-w-0 ${isPackages ? "min-[721px]:px-[42px]" : ""}`}>
        <div
          ref={track}
          onScroll={update}
          tabIndex={0}
          aria-label="اسحب للتنقل"
          className="flex min-w-0 snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth pt-[18px] pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [overscroll-behavior-inline:contain] [touch-action:pan-x_pan-y] min-[601px]:gap-[18px] motion-reduce:scroll-auto"
        >
          {items.map((item, index) => (
            <div
              className={`flex min-w-0 shrink-0 snap-start [&>*]:w-full basis-[calc(100%_-_32px)] min-[601px]:basis-[calc((100%_-_18px)/2)] ${isPackages ? "min-[951px]:basis-[calc((100%_-_36px)/3)]" : ""}`}
              key={item.key ?? index}
            >
              {item}
            </div>
          ))}
        </div>

        {isPackages && position.last > 0 && (
          <>
            <button
              className="absolute right-0 top-1/2 z-10 hidden size-10 -translate-y-1/2 place-items-center rounded-full border border-line bg-white text-2xl font-bold leading-none text-brand shadow-[0_4px_14px_#143b6518] transition hover:scale-105 hover:bg-ice disabled:cursor-not-allowed disabled:opacity-35 min-[721px]:grid"
              type="button"
              aria-label="الخدمة السابقة"
              onClick={() => go(position.current - 1)}
              disabled={position.current === 0}
            >
              →
            </button>
            <button
              className="absolute left-0 top-1/2 z-10 hidden size-10 -translate-y-1/2 place-items-center rounded-full border border-line bg-white text-2xl font-bold leading-none text-brand shadow-[0_4px_14px_#143b6518] transition hover:scale-105 hover:bg-ice disabled:cursor-not-allowed disabled:opacity-35 min-[721px]:grid"
              type="button"
              aria-label="الخدمة التالية"
              onClick={() => go(position.current + 1)}
              disabled={position.current === position.last}
            >
              ←
            </button>
          </>
        )}
      </div>

      {position.last > 0 && (
        <div className="mt-2 flex items-center justify-center gap-1" role="group" aria-label="مواضع السلايدر">
          {Array.from({ length: position.last + 1 }, (_, index) => (
            <button
              type="button"
              key={index}
              className="grid min-h-9 min-w-[27px] place-items-center border-0 bg-transparent"
              aria-label={`انتقل إلى الموضع ${index + 1}`}
              aria-current={position.current === index ? "true" : undefined}
              onClick={() => go(index)}
            >
              <span className={`size-2 rounded-full ${position.current === index ? "bg-brand" : "bg-[#9db8d2]"}`} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
