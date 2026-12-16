"use client";

import BookingActions from "./booking/BookingActions";
import BookingCustomerFields from "./booking/BookingCustomerFields";
import BookingLocationFields from "./booking/BookingLocationFields";
import BookingProgress from "./booking/BookingProgress";
import BookingSuccess from "./booking/BookingSuccess";
import BookingSummary from "./booking/BookingSummary";
import useBookingWizard from "./booking/useBookingWizard";
import { labels } from "./booking/constants";

export default function BookingWizard() {
  const booking = useBookingWizard();
  const {
    step,
    fields,
    error,
    busy,
    advancing,
    locating,
    reference,
    summary,
    bind,
    selected,
    select,
    setField,
    chooseManualLocation,
    useCurrentLocation,
    submit,
    move,
    goPrevious,
  } = booking;

  return (
    <section
      id="booking"
      className="my-14 rounded-[22px] border border-line bg-white p-[clamp(16px,4vw,48px)] shadow-[0_12px_38px_#123e6a14] min-[721px]:my-20"
    >
      <h2 className="mb-6 text-center text-[clamp(26px,3vw,42px)] font-extrabold">
        احجز <em>غسيلك</em>
      </h2>

      {step === 3 ? (
        <BookingSuccess reference={reference} onNewBooking={() => move(0)} />
      ) : (
        <form onSubmit={submit}>
          <BookingProgress step={step} />

          <fieldset
            className="min-w-0 border-0 p-0 disabled:opacity-70"
            disabled={busy || advancing}
          >
            <legend className="sr-only">{labels[step]}</legend>

            {step === 0 && (
              <BookingCustomerFields
                fields={fields}
                bind={bind}
                selected={selected}
                select={select}
                setField={setField}
              />
            )}

            {step === 1 && (
              <BookingLocationFields
                selected={selected}
                setField={setField}
                fields={fields}
                bind={bind}
                locating={locating}
                useCurrentLocation={useCurrentLocation}
                chooseManualLocation={chooseManualLocation}
              />
            )}

            {step === 2 && (
              <BookingSummary summary={summary} fields={fields} />
            )}
          </fieldset>

          {error && (
            <p
              className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-sm font-medium text-red-700"
              role="alert"
            >
              {error}
            </p>
          )}

          <BookingActions
            step={step}
            busy={busy}
            advancing={advancing}
            locating={locating}
            onPrevious={goPrevious}
          />
        </form>
      )}
    </section>
  );
}
