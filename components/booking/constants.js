export const labels = ["معلومات الحجز", "الموعد والموقع", "مراجعة وتأكيد"];
export const initial = {
  name: "",
  phone: "",
  car: "",
  date: "",
  time: "",
  location: "",
  locationMode: "",
  latitude: null,
  longitude: null,
};

export const inputClass =
  "mt-1.5 min-h-[52px] w-full min-w-0 rounded-[9px] border border-[#a9bed3] bg-white p-2.5 text-base font-normal text-ink placeholder:text-right placeholder:text-[#536981] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand";
export const labelClass = "block text-[clamp(14px,1.65vw,20px)] font-extrabold";

export function localToday() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Damascus",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const get = (type) =>
    parts.find((part) => part.type === type).value;

  return `${get("year")}-${get("month")}-${get("day")}`;
}

