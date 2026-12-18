"use client";

import {
  Children,
  cloneElement,
  useEffect,
  useMemo,
  useState,
} from "react";

import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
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

export default function Carousel({
  label,
  variant = "default",
  children,
}) {
  const items = Children.toArray(children);

  const isPackages = variant === "packages";
  const isReviews = variant === "reviews";
  const isLoop = isPackages || isReviews;

  const slides = isPackages
    ? [...items, ...items, ...items]
    : items;

  function navigateReview(action) {
    if (!emblaApi) return;

    const plugin = emblaApi.plugins().autoScroll;

    plugin?.stop();
    action();

    if (!window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches) {
      plugin?.play(2500);
    }
  }

  function goToDot(index) {
    if (!emblaApi || !items.length) return;

    if (!isPackages) {
      navigateReview(() => emblaApi.scrollTo(index));
      return;
    }

    const current = emblaApi.selectedScrollSnap();

    const targets = [
      index,
      index + items.length,
      index + items.length * 2,
    ];

    const total = slides.length;

    const distance = (target) => {
      const d = Math.abs(target - current);
      return Math.min(d, total - d);
    };

    targets.sort((a, b) => distance(a) - distance(b));

    emblaApi.scrollTo(targets[0]);
  }

  const [selectedIndex, setSelectedIndex] =
    useState(isPackages ? 1 : 0);

  const [snapCount, setSnapCount] =
    useState(items.length);

  const [isDragging, setIsDragging] =
    useState(false);

  const plugins = useMemo(() => {
    if (!isReviews) return [];

    return [
      AutoScroll({
        speed: 0.8,
        startDelay: 1500,
        direction: "forward",
        stopOnInteraction: false,
        stopOnMouseEnter: true,
        stopOnFocusIn: true,
        breakpoints: {
          "(prefers-reduced-motion: reduce)": {
            active: false,
          },
        },
      }),
    ];
  }, [isReviews]);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: isLoop,
    direction: "rtl",
    align: "start",
    slidesToScroll: 1,
    startIndex: isPackages ? items.length + 1 : 0,
    duration: 28,
    dragFree: isReviews,
    skipSnaps: false,
    containScroll: "trimSnaps",

    watchDrag: (_, event) => {
      return !event.target.closest?.(
        "button, a, input, textarea, select, [data-no-drag]"
      );
    },

    breakpoints: {
      "(min-width: 951px)": {
        align: isPackages ? "center" : "start",
      },
      "(prefers-reduced-motion: reduce)": {
        duration: 0,
      },
    },
  }, plugins);

  useEffect(() => {
    if (!emblaApi) return;

    function sync() {
      setSelectedIndex(
        emblaApi.selectedScrollSnap()
      );

      setSnapCount(
        emblaApi.scrollSnapList().length
      );
    }

    const startDrag = () => setIsDragging(true);
    const stopDrag = () => setIsDragging(false);

    sync();

    emblaApi.on("select", sync);
    emblaApi.on("reInit", sync);
    emblaApi.on("pointerDown", startDrag);
    emblaApi.on("pointerUp", stopDrag);

    return () => {
      emblaApi.off("select", sync);
      emblaApi.off("reInit", sync);
      emblaApi.off("pointerDown", startDrag);
      emblaApi.off("pointerUp", stopDrag);
    };
  }, [emblaApi]);

  function selectCard(event, index) {
    if (!isPackages || !emblaApi) return;

    if (!window.matchMedia(
      "(min-width: 951px)"
    ).matches) return;

    if (event.target.closest?.(
      "button, a, input, textarea, select, [role='dialog']"
    )) return;

    emblaApi.scrollTo(index);
  }

  return (
    <div
      dir="rtl"
      className="relative min-w-0"
      role="group"
      aria-label={label}
    >
      <div
        ref={emblaRef}
        className="overflow-hidden"
        onDragStart={(event) => event.preventDefault()}
      >
        <div
          className={`
            flex min-w-0
            
            pt-[18px] pb-3
            [touch-action:pan-y_pinch-zoom]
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
          {slides.map((item, index) => (
            <div
              key={`${item.key ?? "slide"}-${index}`}
              onClick={(event) =>
                selectCard(event, index)
              }
              className={`
                flex min-w-0 shrink-0 box-border px-[6px] min-[601px]:px-[9px]
                basis-[calc(100%_-_20px)]
                [&>*]:w-full
                min-[601px]:basis-1/2
                ${
                  isPackages
                    ? "min-[951px]:basis-1/3"
                    : ""
                }
                ${
                  isReviews
                    ? "min-[1024px]:basis-1/4"
                    : ""
                }
              `}
            >
              {isPackages
                ? cloneElement(item, {
                    isCentered: selectedIndex === index,
                  })
                : item}
            </div>
          ))}
        </div>
      </div>

      <div
        dir="rtl"
        className="mt-5 flex items-center justify-center gap-4"
      >
        {isLoop && !isReviews && (
          <CarouselArrow
            label={isReviews
              ? "الرأي السابق"
              : "الخدمة السابقة"}
            onClick={() => navigateReview(() => emblaApi?.scrollPrev())}
          >
            {"\u2192"}
          </CarouselArrow>
        )}

        <CarouselDots
          count={isPackages ? items.length : snapCount}
          current={isPackages ? selectedIndex % Math.max(1, items.length) : selectedIndex}
          onChange={goToDot}
          label={label}
        />

        {isLoop && !isReviews && (
          <CarouselArrow
            label={isReviews
              ? "الرأي التالي"
              : "الخدمة التالية"}
            onClick={() => navigateReview(() => emblaApi?.scrollNext())}
          >
            {"\u2190"}
          </CarouselArrow>
        )}
      </div>
    </div>
  );
}


