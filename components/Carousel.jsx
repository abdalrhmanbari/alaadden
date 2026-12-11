"use client";

import { Children, cloneElement, isValidElement, useEffect, useRef, useState } from "react";

export default function Carousel({ label, variant, children }) {
  const track = useRef(null);
  const items = Children.toArray(children);
  const [position, setPosition] = useState({ current: 0, last: 0, center: -1 });

  function metrics() {
    const element = track.current;
    if (!element) return { element: null, distance: 1, max: 0 };

    const first = element.firstElementChild;
    const gap = parseFloat(getComputedStyle(element).columnGap) || 0;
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
    const viewportCenter = viewport.left + viewport.width / 2;
    let current = 0;
    let closestStartDistance = Number.POSITIVE_INFINITY;
    let center = -1;
    let nearestCenterDistance = Number.POSITIVE_INFINITY;

    Array.from(element.children).forEach((child, index) => {
      const rect = child.getBoundingClientRect();
      const childStart = isRtl ? rect.right : rect.left;
      const distanceFromStart = Math.abs(childStart - viewportStart);
      const childCenter = rect.left + rect.width / 2;
      const distanceFromCenter = Math.abs(childCenter - viewportCenter);

      if (distanceFromStart < closestStartDistance) {
        closestStartDistance = distanceFromStart;
        current = index;
      }
      if (distanceFromCenter < nearestCenterDistance) {
        nearestCenterDistance = distanceFromCenter;
        center = index;
      }
    });

    current = Math.min(last, current);

    setPosition((previous) =>
      previous.current === current &&
      previous.last === last &&
      previous.center === center
        ? previous
        : { current, last, center },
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
    const targetItem = element.children[target];
    targetItem?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "start",
    });
  }

  return (
    <div className={`carousel carousel--${variant}`} role="group" aria-label={label}>
      <div className="carousel-viewport">
        <div
          className="carousel-track"
          ref={track}
          onScroll={update}
          tabIndex={0}
          aria-label="اسحب للتنقل"
        >
          {items.map((item, index) => {
            const card = variant === "packages" && isValidElement(item)
              ? cloneElement(item, { featured: position.center === index })
              : item;

            return (
              <div className="carousel-item" key={item.key ?? index}>
                {card}
              </div>
            );
          })}
        </div>

        {variant === "packages" && position.last > 0 && (
          <>
            <button
              className="carousel-arrow carousel-arrow--previous"
              type="button"
              aria-label="الخدمة السابقة"
              onClick={() => go(position.current - 1)}
              disabled={position.current === 0}
            >
              →
            </button>
            <button
              className="carousel-arrow carousel-arrow--next"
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
        <div className="carousel-dots" role="group" aria-label="مواضع السلايدر">
          {Array.from({ length: position.last + 1 }, (_, index) => (
            <button
              type="button"
              key={index}
              aria-label={`انتقل إلى الموضع ${index + 1}`}
              aria-current={position.current === index ? "true" : undefined}
              onClick={() => go(index)}
            >
              <span />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
