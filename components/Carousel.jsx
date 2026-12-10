"use client";

import { Children, useEffect, useRef, useState } from "react";

export default function Carousel({ label, variant, children }) {
  const track = useRef(null);
  const items = Children.toArray(children);
  const [position, setPosition] = useState({ current: 0, last: 0 });

  function metrics() {
    const element = track.current;
    const first = element.firstElementChild;
    const gap = parseFloat(getComputedStyle(element).columnGap) || 0;
    return {
      element,
      distance: (first?.getBoundingClientRect().width || 1) + gap,
      max: element.scrollWidth - element.clientWidth,
    };
  }

  function update() {
    const { element, distance, max } = metrics();
    const last = Math.ceil(Math.max(0, max - 1) / distance);
    const offset = Math.abs(element.scrollLeft);
    const current = offset >= max - 2 ? last : Math.round(offset / distance);
    setPosition((previous) =>
      previous.current === current && previous.last === last
        ? previous
        : { current, last },
    );
  }

  useEffect(() => {
    const observer = new ResizeObserver(update);
    observer.observe(track.current);
    update();
    return () => observer.disconnect();
  }, []);

  function go(index) {
    const { element, distance, max } = metrics();
    element.scrollTo({ left: -Math.min(max, index * distance) });
  }

  return (
    <div className={`carousel carousel--${variant}`} role="group" aria-label={label}>
      <div className="carousel-track" ref={track} onScroll={update} tabIndex={0} aria-label="اسحب للتنقل">
        {items.map((item) => <div className="carousel-item" key={item.key}>{item}</div>)}
      </div>
      {position.last > 0 && (
        <div className="carousel-controls">
          <button type="button" aria-label="السابق" onClick={() => go(position.current - 1)} disabled={position.current === 0}>→</button>
          <div className="carousel-dots">
            {Array.from({ length: position.last + 1 }, (_, index) => (
              <button
                type="button"
                key={index}
                aria-label={`انتقل إلى الموضع ${index + 1}`}
                aria-current={position.current === index ? "true" : undefined}
                onClick={() => go(index)}
              ><span /></button>
            ))}
          </div>
          <button type="button" aria-label="التالي" onClick={() => go(position.current + 1)} disabled={position.current === position.last}>←</button>
        </div>
      )}
    </div>
  );
}
