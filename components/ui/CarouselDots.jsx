
export default function CarouselDots({
  count,
  current,
  onChange,
  label = "مواضع السلايدر",
}) {
  if (count <= 1) return null;

  return (
    <div
      className="mt-2 flex items-center justify-center gap-0"
      role="group"
      aria-label={label}
      dir="rtl"
    >
      {Array.from({ length: count }, (_, index) => {
        const active = current === index;

        return (
          <button
            key={index}
            type="button"
            className="
              grid size-7 shrink-0
              place-items-center
              rounded-full border-0 bg-transparent
              min-[721px]:size-9
            "
            aria-label={`انتقل إلى الموضع ${index + 1}`}
            aria-current={active ? "true" : undefined}
            onClick={() => onChange(index)}
          >
            <span
              className={`size-2 rounded-full transition-all duration-200 ${
                active
                  ? "scale-125 bg-brand"
                  : "bg-carousel-dot hover:bg-brand/60"
              }`}
              aria-hidden="true"
            />
          </button>
        );
      })}
    </div>
  );
}
