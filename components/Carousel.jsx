
"use client";

import {
  Children,
  cloneElement,
  useEffect,
  useRef,
  useState,
} from "react";

import CarouselDots from "./ui/CarouselDots";

const arrowClass =
  "absolute top-1/2 z-10 hidden size-10 -translate-y-1/2 place-items-center rounded-full border border-line bg-white text-2xl font-bold leading-none text-brand shadow-carousel-arrow transition duration-200 hover:scale-105 hover:bg-ice disabled:cursor-not-allowed disabled:opacity-35 min-[721px]:grid motion-reduce:transition-none";

function CarouselArrow({
  side,
  label,
  disabled,
  onClick,
  children,
}) {
  return (
    <button
      type="button"
      className={`${arrowClass} ${side}`}
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

function getScrollPoints(element) {
  const rtl = getComputedStyle(element).direction === "rtl";

  const max = Math.max(
    0,
    element.scrollWidth - element.clientWidth
  );

  const first = element.firstElementChild;
  const points = [0];

  if (!first || max <= 1) {
    return { points, rtl };
  }

  const firstRect = first.getBoundingClientRect();

  Array.from(element.children).forEach((child) => {
    const rect = child.getBoundingClientRect();

    const offset = rtl
      ? firstRect.right - rect.right
      : rect.left - firstRect.left;

    const point = Math.max(0, Math.min(max, offset));

    if (point - points[points.length - 1] > 1) {
      points.push(point);
    }
  });

  if (max - points[points.length - 1] > 1) {
    points.push(max);
  } else {
    points[points.length - 1] = max;
  }

  return { points, rtl };
}

export default function Carousel({
  label,
  variant = "default",
  children,
}) {
  const track = useRef(null);

  const scrollData = useRef({
    points: [0],
    rtl: false,
  });

  const items = Children.toArray(children);
  const itemCount = items.length;
  const isPackages = variant === "packages";

  const [centeredIndex, setCenteredIndex] = useState(1);
  const [leftmostIndex, setLeftmostIndex] = useState(0);

  const [position, setPosition] = useState({
    current: 0,
    last: 0,
  });

  useEffect(() => {
    const element = track.current;

    if (!element) return;

    function syncPosition() {
      if (isPackages) {
        const trackRect = element.getBoundingClientRect();

        // Find center package
        const trackCenter =
          trackRect.left + trackRect.width / 2;

        let centerIndex = 0;
        let minDistance = Infinity;

        // Find leftmost visible package
        const viewportLeft =
          trackRect.left + element.clientLeft;

        const viewportRight =
          viewportLeft + element.clientWidth;

        let leftIndex = 0;
        let leftPosition = Infinity;

        Array.from(element.children).forEach(
          (child, index) => {
            const rect = child.getBoundingClientRect();

            // Center detection
            const cardCenter =
              rect.left + rect.width / 2;

            const distance = Math.abs(
              cardCenter - trackCenter
            );

            if (distance < minDistance) {
              minDistance = distance;
              centerIndex = index;
            }

            // Leftmost visible card detection
            const isVisible =
              rect.right > viewportLeft &&
              rect.left < viewportRight;

            if (isVisible && rect.left < leftPosition) {
              leftPosition = rect.left;
              leftIndex = index;
            }
          }
        );

        setCenteredIndex(centerIndex);
        setLeftmostIndex(leftIndex);
      }

      // Original carousel position logic
      const { points, rtl } = scrollData.current;
      const last = points.length - 1;

      const offset = Math.max(
        0,
        Math.min(
          points[last],
          rtl ? -element.scrollLeft : element.scrollLeft
        )
      );

      let current = 0;
      let closest = Infinity;

      points.forEach((point, index) => {
        const distance = Math.abs(point - offset);

        if (distance < closest) {
          closest = distance;
          current = index;
        }
      });

      setPosition((previous) =>
        previous.current === current &&
        previous.last === last
          ? previous
          : { current, last }
      );
    }

    function measure() {
      scrollData.current = getScrollPoints(element);
      syncPosition();
    }

    const observer = new ResizeObserver(measure);

    observer.observe(element);

    Array.from(element.children).forEach((child) => {
      observer.observe(child);
    });

    element.addEventListener("scroll", syncPosition, {
      passive: true,
    });

    measure();

    return () => {
      observer.disconnect();
      element.removeEventListener("scroll", syncPosition);
    };
  }, [itemCount, variant, isPackages]);

  // Original navigation: no looping
  function go(index) {
    const element = track.current;

    if (!element) return;

    const { points, rtl } = scrollData.current;

    const target = Math.max(
      0,
      Math.min(points.length - 1, index)
    );

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    element.scrollTo({
      left: rtl ? -points[target] : points[target],
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }

  return (
    <div
      className="relative min-w-0"
      role="group"
      aria-label={label}
    >
      <div
        className={`relative min-w-0 ${
          isPackages ? "min-[721px]:px-[42px]" : ""
        }`}
      >
        {/* Carousel Track */}
        <div
          ref={track}
          tabIndex={0}
          aria-label="اسحب للتنقل"
          className={`
            flex min-w-0 snap-x snap-mandatory
            gap-3 overflow-x-auto scroll-smooth
            pt-[18px] pb-3
            [scrollbar-width:none]
            [&::-webkit-scrollbar]:hidden
            [overscroll-behavior-inline:contain]
            [touch-action:pan-x_pan-y]
            min-[601px]:gap-[18px]
            motion-reduce:scroll-auto

            ${
              isPackages
                ? "min-[951px]:pt-12 min-[951px]:pb-6"
                : ""
            }
          `}
        >
          {items.map((item, index) => (
            <div
              key={item.key ?? index}
              className={`
                flex min-w-0 shrink-0 snap-start
                basis-[calc(100%_-_32px)]
                [&>*]:w-full
                min-[601px]:basis-[calc((100%_-_18px)/2)]

                ${
                  isPackages
                    ? "min-[951px]:basis-[calc((100%_-_36px)/3)]"
                    : ""
                }
              `}
            >
             {isPackages
  ? cloneElement(item, {
      isCentered: centeredIndex === index,
    })
  : item}
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        {isPackages && position.last > 0 && (
          <>
            <CarouselArrow
              side="right-0"
              label="الخدمة السابقة"
              disabled={position.current === 0}
              onClick={() => go(position.current - 1)}
            >
              →
            </CarouselArrow>

            <CarouselArrow
              side="left-0"
              label="الخدمة التالية"
              disabled={position.current === position.last}
              onClick={() => go(position.current + 1)}
            >
              ←
            </CarouselArrow>
          </>
        )}
      </div>

      <CarouselDots
        count={position.last + 1}
        current={position.current}
        onChange={go}
        label="مواضع السلايدر"
      />
    </div>
  );
}
