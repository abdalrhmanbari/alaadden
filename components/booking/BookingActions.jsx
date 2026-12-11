import Button from "../ui/Button";
export default function BookingActions({
  step,
  busy,
  advancing,
  locating,
  onPrevious,
}) {
  return (
          <div
            className="mt-5 flex w-full flex-nowrap items-center gap-2.5 sm:flex-wrap"
            aria-busy={busy || advancing}
          >
            <Button type="submit"
              variant="primary" size="form" shape="rounded" className="min-w-0 flex-1 sm:flex-none"
              aria-live="polite"
              aria-busy={busy || advancing}
              disabled={busy || advancing || locating}
            >
              {step < 2
                ? advancing
                  ? "جاري تأكيد الموعد…"
                  : "التالي ←"
                : busy
                  ? "جاري تأكيد الحجز…"
                  : "تأكيد الحجز"}
            </Button>

            {step > 0 && (
              <Button
                type="button"
                variant="outline" size="form" shape="rounded" className="min-w-0 flex-1 sm:flex-none"
                disabled={busy || locating}
                onClick={onPrevious}
              >
                السابق
              </Button>
            )}
          </div>
  );
}
