export default function CarouselDots({
  count,
  current,
  onChange,
  label = "مواضع السلايدر",
}) {
  if (count <= 1) return null;

  const dotCount = Math.min(3, count);

  const activeDot = Math.floor(
    current * dotCount / count
  );

  return (
    <div
      className="mt-2 flex items-center justify-center gap-0"
      role="group"
      aria-label={label}
      dir="rtl"
    >
      {Array.from({ length: dotCount }, (_, index) => {
        const active = activeDot === index;

        const target = Math.ceil(
          index * count / dotCount
        );

        return (
          <button
            key={index}
            type="button"
            className="
              grid h-8 min-w-5 shrink-0
              place-items-center
              rounded-full border-0 bg-transparent
              px-1
            "
            aria-label={`انتقل إلى المجموعة ${index + 1}`}
            aria-current={active ? "true" : undefined}
            onClick={() => onChange(target)}
          >
            <span
              className={`block h-[9px] rounded-full transition-all duration-300 ${
                active
                  ? "w-7 bg-brand"
                  : "w-[9px] bg-[#CBD5E1] hover:bg-brand/50"
              }`}
              aria-hidden="true"
            />
          </button>
        );
      })}
    </div>
  );
}