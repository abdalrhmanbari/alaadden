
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
  "hidden size-10 shrink-0 place-items-center rounded-full border border-line bg-white text-xl font-bold text-brand shadow-carousel-arrow transition duration-200 hover:scale-105 hover:bg-ice min-[721px]:grid motion-reduce:transition-none";
function CarouselArrow({ label, onClick, children }) {
  return (
    <button
      type="button"
      className={arrowClass}
      aria-label={label}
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

  const dragData = useRef(null);
  const suppressClickUntil = useRef(0);

  const items = Children.toArray(children);
  const itemCount = items.length;

  const isPackages = variant === "packages";

  const [desktopLoop, setDesktopLoop] = useState(false);
  const [activeIndex, setActiveIndex] = useState(1);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 951px)");

    const update = () => {
      setDesktopLoop(isPackages && itemCount >= 3 && media.matches);
    };

    update();
    media.addEventListener("change", update);

    return () => media.removeEventListener("change", update);
  }, [isPackages, itemCount]);

  const visibleItems = desktopLoop
    ? [-1, 0, 1].map((offset) =>
        items[(activeIndex + offset + itemCount) % itemCount]
      )
    : items;

  function rotatePackage(offset) {
    setActiveIndex((current) =>
      (current + offset + itemCount) % itemCount
    );
  }
  const isReviews = variant === "reviews";
  const hasArrows = isPackages || isReviews;
  const isLoop = hasArrows;

  const [centeredIndex, setCenteredIndex] = useState(1);
  const [isDragging, setIsDragging] = useState(false);

  const [position, setPosition] = useState({
    current: 0,
    last: 0,
  });

  // Measure and synchronize carousel
  useEffect(() => {
    const element = track.current;

    if (!element) return;

    function syncPosition() {
      // Detect centered package
      if (isPackages) {
        const trackRect = element.getBoundingClientRect();

        const trackCenter =
          trackRect.left + trackRect.width / 2;

        let centerIndex = 0;
        let minDistance = Infinity;

        Array.from(element.children).forEach(
          (child, index) => {
            const rect = child.getBoundingClientRect();

            const cardCenter =
              rect.left + rect.width / 2;

            const distance = Math.abs(
              cardCenter - trackCenter
            );

            if (distance < minDistance) {
              minDistance = distance;
              centerIndex = index;
            }
          }
        );

        setCenteredIndex((previous) =>
          previous === centerIndex
            ? previous
            : centerIndex
        );
      }

      // Synchronize dots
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
  }, [itemCount, variant, isPackages, desktopLoop]);

  // Infinite navigation for both sections
  function go(index) {
    if (desktopLoop) {
      setActiveIndex((index + itemCount) % itemCount);
      return;
    }
    const element = track.current;

    if (!element) return;

    const { points, rtl } = scrollData.current;
    const count = points.length;

    if (count <= 1) return;

    const isWrapping = index < 0 || index >= count;

    const target = isLoop
      ? ((index % count) + count) % count
      : Math.max(0, Math.min(count - 1, index));

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    element.scrollTo({
      left: rtl ? -points[target] : points[target],
      behavior:
        reduceMotion || (isLoop && isWrapping)
          ? "auto"
          : "smooth",
    });
  }

  // Start mouse drag
  function handlePointerDown(event) {
    if (
      event.pointerType !== "mouse" ||
      event.button !== 0
    ) {
      return;
    }

    if (
      event.target.closest?.(
        "button, a, input, textarea, select, summary, [data-no-drag]"
      )
    ) {
      return;
    }

    const element = track.current;

    if (!element) return;

    const { rtl } = scrollData.current;

    const startOffset = rtl
      ? -element.scrollLeft
      : element.scrollLeft;

    dragData.current = {
      startX: event.clientX,
      clickedIndex: Array.from(element.children).findIndex(
        (child) => child.contains(event.target)
      ),
      startOffset,
      moved: false,
    };

    event.currentTarget.setPointerCapture(event.pointerId);
  }

  // Move carousel with mouse
  function handlePointerMove(event) {
    const drag = dragData.current;
    const element = track.current;

    if (!drag || !element) return;

    const distance = event.clientX - drag.startX;

    if (!drag.moved && Math.abs(distance) < 4) {
      return;
    }

    drag.moved = true;

    event.preventDefault();
    setIsDragging(true);

    if (desktopLoop) return;

    const max = Math.max(
      0,
      element.scrollWidth - element.clientWidth
    );

    const rawTarget = drag.startOffset - distance;

    const target = Math.max(
      0,
      Math.min(max, rawTarget)
    );

    const { rtl } = scrollData.current;

    element.scrollLeft = rtl ? -target : target;
  }

  // Finish dragging
  function handlePointerUp(event) {
    const drag = dragData.current;
    const element = track.current;

    if (!drag || !element) return;

    if (desktopLoop) {
      if (drag.moved) {
        suppressClickUntil.current = Date.now() + 350;

        const distance = event.clientX - drag.startX;
        const { rtl } = scrollData.current;

        if (Math.abs(distance) >= 30) {
          rotatePackage((rtl ? distance : -distance) > 0 ? 1 : -1);
        }
      } else if (drag.clickedIndex >= 0) {
        rotatePackage(drag.clickedIndex - 1);
      }
    } else if (drag.moved) {
      suppressClickUntil.current = Date.now() + 350;

      const { points, rtl } = scrollData.current;

      const max = points[points.length - 1];

      const distance = event.clientX - drag.startX;

      const rawTarget = drag.startOffset - distance;

      const currentOffset = rtl
        ? -element.scrollLeft
        : element.scrollLeft;

      let target = points[0];
      let wrapped = false;

      // Wrap when dragging beyond either end
      if (isLoop && rawTarget > max + 30) {
        target = points[0];
        wrapped = true;
      } else if (isLoop && rawTarget < -30) {
        target = points[points.length - 1];
        wrapped = true;
      } else {
        let closest = Infinity;

        points.forEach((point) => {
          const distance = Math.abs(
            point - currentOffset
          );

          if (distance < closest) {
            closest = distance;
            target = point;
          }
        });
      }

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      element.scrollTo({
        left: rtl ? -target : target,
        behavior:
          reduceMotion || wrapped ? "auto" : "smooth",
      });
    }

    if (
      event.currentTarget.hasPointerCapture(event.pointerId)
    ) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    dragData.current = null;
    setIsDragging(false);
  }

  function handlePointerCancel() {
    dragData.current = null;
    setIsDragging(false);
  }

  // Prevent accidental clicks after dragging
  function handleClickCapture(event) {
    if (Date.now() < suppressClickUntil.current) {
      event.preventDefault();
      event.stopPropagation();
      suppressClickUntil.current = 0;
    }
  }

  return (
    <div
      className="relative min-w-0"
      role="group"
      aria-label={label}
    >
      <div className="relative min-w-0">

        {/* Carousel Track */}
        <div
          ref={track}
          tabIndex={0}
          aria-label="اسحب للتنقل"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          onClickCapture={handleClickCapture}
          onDragStart={(event) => event.preventDefault()}
          style={{
            scrollBehavior: isDragging ? "auto" : undefined,
          }}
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
              isDragging
                ? "cursor-grabbing select-none"
                : "cursor-grab"
            }

            ${
              isPackages
                ? "min-[951px]:pt-12 min-[951px]:pb-6"
                : ""
            }
          `}
        >
          {visibleItems.map((item, index) => (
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

                ${
                  isReviews
                    ? "min-[1024px]:basis-[calc((100%_-_54px)/4)]"
                    : ""
                }
              `}
            >
              {isPackages
                ? cloneElement(item, {
                    isCentered: desktopLoop ? index === 1 : centeredIndex === index,
                  })
                : item}
            </div>
          ))}
        </div>
      </div>

      {/* Arrows + Center Dots for BOTH sections */}
      {hasArrows && (
        <div
          dir="rtl"
          className="mt-5 flex items-center justify-center gap-4"
        >
          {/* Right Arrow */}
          <CarouselArrow
            label={isReviews ? "الرأي السابق" : "الخدمة السابقة"}
            onClick={() => go((desktopLoop ? activeIndex : position.current) - 1)}
          >
            →
          </CarouselArrow>

          {/* Center Dots */}
          <CarouselDots
            count={desktopLoop ? itemCount : position.last + 1}
            current={desktopLoop ? activeIndex : position.current}
            onChange={go}
            label={
              isReviews
                ? "مواضع آراء الزبائن"
                : "مواضع باقات الغسيل"
            }
          />

          {/* Left Arrow */}
          <CarouselArrow
            label={isReviews ? "الرأي التالي" : "الخدمة التالية"}
            onClick={() => go((desktopLoop ? activeIndex : position.current) + 1)}
          >
            ←
          </CarouselArrow>
        </div>
      )}

      {/* Default carousel dots */}
      {!hasArrows && (
        <CarouselDots
          count={desktopLoop ? itemCount : position.last + 1}
          current={desktopLoop ? activeIndex : position.current}
          onChange={go}
          label="مواضع السلايدر"
        />
      )}
    </div>
  );
}

