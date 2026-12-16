import AvailableSlots from "./AvailableSlots";
import { inputClass, labelClass, localToday } from "./constants";
import LocationChoiceIcon from "./LocationChoiceIcon";

export default function BookingLocationFields({
  fields,
  selected,
  setField,
  bind,
  locating,
  useCurrentLocation,
  chooseManualLocation,
}) {
  return (
              <div className="grid grid-cols-1 gap-[clamp(10px,2.5vw,32px)] sm:grid-cols-2">
                <div className="col-span-full">
                  <span className={labelClass}>التاريخ والوقت</span>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    <input
                      className={`${inputClass} w-auto flex-[1_1_125px]`}
                      type="date"
                      aria-label="التاريخ"
                      min={localToday()}
                      required
                      {...bind("date")}
                      onChange={(event) => {
                        setField("date", event.target.value);
                        setField("time", "");
                      }}
                    />
                    
                  </div>
                </div>

                <div className="col-span-full">
  <AvailableSlots
    date={fields.date}
    plan={selected}
    value={fields.time}
    onChange={(time) => setField("time", time)}
  />
</div>

<div className="col-span-full mt-0.5 flex min-w-0 flex-col gap-3">
                  <strong className="text-[clamp(16px,1.8vw,21px)] font-extrabold">
                    أين ترغب في تقديم الخدمة؟
                  </strong>

                  <div
                    className="grid grid-cols-1 gap-3 sm:grid-cols-2"
                    role="group"
                    aria-label="طريقة تحديد الموقع"
                  >
                    <button
                      type="button"
                      className={`flex min-h-[72px] w-full min-w-0 items-center justify-start gap-3 rounded-[15px] border bg-linear-to-b px-3 py-3 text-right transition hover:-translate-y-px hover:border-[#78aee0] disabled:cursor-wait disabled:opacity-70 min-[601px]:min-h-[82px] min-[601px]:px-4 ${
                        fields.locationMode === "current"
                          ? "border-brand bg-ice shadow-[0_0_0_3px_#0869ce14]"
                          : "border-[#c9deef] from-white to-[#f7fbff]"
                      }`}
                      aria-pressed={fields.locationMode === "current"}
                      disabled={locating}
                      onClick={useCurrentLocation}
                    >
                      <LocationChoiceIcon />
                      <span className="flex min-w-0 flex-col gap-0.5">
                        <strong className="text-[15px] font-extrabold">
                          {locating ? "جارٍ تحديد موقعك…" : "استخدم موقعي الحالي"}
                        </strong>
                        <small className="text-xs font-medium text-[#647b93]">
                          تحديد تلقائي عبر GPS
                        </small>
                      </span>
                    </button>

                    <button
                      type="button"
                      className={`flex min-h-[72px] w-full min-w-0 items-center justify-start gap-3 rounded-[15px] border bg-linear-to-b px-3 py-3 text-right transition hover:-translate-y-px hover:border-[#78aee0] min-[601px]:min-h-[82px] min-[601px]:px-4 ${
                        fields.locationMode === "manual"
                          ? "border-brand bg-ice shadow-[0_0_0_3px_#0869ce14]"
                          : "border-[#c9deef] from-white to-[#f7fbff]"
                      }`}
                      aria-pressed={fields.locationMode === "manual"}
                      onClick={chooseManualLocation}
                    >
                      <LocationChoiceIcon manual />
                      <span className="flex min-w-0 flex-col gap-0.5">
                        <strong className="text-[15px] font-extrabold">
                          إدخال العنوان يدوياً
                        </strong>
                        <small className="text-xs font-medium text-[#647b93]">
                          المدينة والحي والشارع
                        </small>
                      </span>
                    </button>
                  </div>

                  {fields.locationMode === "current" && (
                    <div
                      className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border border-[#c9deef] bg-[#f4f9fe] px-3 py-2.5 text-[13px] text-[#23496d]"
                      aria-live="polite"
                    >
                      {locating ? (
                        <span>يرجى الانتظار، جارٍ تحديد موقعك…</span>
                      ) : Number.isFinite(fields.latitude) &&
                        Number.isFinite(fields.longitude) ? (
                        <>
                          <span>تم تحديد موقعك بنجاح.</span>
                          <a
                            className="font-extrabold text-brand underline underline-offset-4"
                            href={`https://www.google.com/maps?q=${fields.latitude},${fields.longitude}`}
                            target="_blank"
                            rel="noreferrer"
                          >
                            معاينة الموقع على الخريطة
                          </a>
                          <small className="basis-full text-[11px] text-[#647b93]">
                            سيتم إرسال إحداثيات موقعك مع طلب الحجز.
                          </small>
                        </>
                      ) : (
                        <span>اضغط على الخيار مرة أخرى لتحديد موقعك.</span>
                      )}
                    </div>
                  )}

                  {fields.locationMode === "manual" && (
                    <label className={labelClass}>
                      العنوان بالتفصيل
                      <input
                        className={inputClass}
                        placeholder="المدينة، الحي، الشارع، رقم البناء"
                        maxLength={200}
                        required
                        {...bind("location")}
                      />
                    </label>
                  )}

                  <p className="m-0 text-[11px] text-[#71859a]">
                    يُستخدم موقعك لتحديد مكان تقديم الخدمة، ولا يُرسل إلا عند إرسال طلب الحجز.
                  </p>
                </div>
              </div>
  );
}
