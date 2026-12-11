"use client";

import { useEffect, useRef, useState } from "react";
import { cars, packages } from "../app/packages";
import { useBooking } from "./BookingContext";

const labels = ["معلومات الحجز", "الموعد والموقع", "مراجعة وتأكيد"];
const initial = {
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

const inputClass =
  "mt-1.5 min-h-[52px] w-full min-w-0 rounded-[9px] border border-[#a9bed3] bg-white p-2.5 text-base font-normal text-ink placeholder:text-right placeholder:text-[#536981] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand";
const labelClass = "block text-[clamp(14px,1.65vw,20px)] font-extrabold";

function localToday() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

function ChevronDown({ open = false }) {
  return (
    <svg
      className={`size-5 shrink-0 text-[#58718b] transition-transform duration-150 ${open ? "rotate-180" : ""}`}
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="m5 7.5 5 5 5-5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PickerMenu({ children, id }) {
  return (
    <div
      id={id}
      className="absolute inset-x-0 top-full z-30 mt-2 max-h-[min(280px,45vh)] overflow-y-auto overscroll-contain rounded-[15px] border border-[#c9deef] bg-white p-2 shadow-[0_14px_34px_#123e6a20] [scrollbar-color:#b7cde1_transparent] [scrollbar-width:thin]"
      role="listbox"
    >
      {children}
    </div>
  );
}

function PickerOption({ children, selected, active = false, onClick, onMouseDown, id }) {
  return (
    <button
      id={id}
      type="button"
      role="option"
      aria-selected={selected}
      data-active={active}
      className="flex min-h-[46px] w-full items-center justify-between gap-3 rounded-[10px] border-0 bg-transparent px-3 py-2.5 text-right text-ink transition-colors hover:bg-ice hover:text-brand focus-visible:bg-ice focus-visible:text-brand aria-selected:bg-ice aria-selected:text-brand data-[active=true]:bg-ice data-[active=true]:text-brand"
      onClick={onClick}
      onMouseDown={onMouseDown}
    >
      {children}
    </button>
  );
}

function ServicePicker({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const options = packages.filter((item) => !item.example);
  const current = options.find((item) => item.id === value);

  return (
    <div
      className={`relative z-10 mt-1.5 min-w-0 [direction:rtl] ${open ? "z-30" : ""}`}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <button
        type="button"
        className="flex min-h-[54px] w-full items-center justify-between gap-2.5 rounded-[14px] border border-[#a9bed3] bg-linear-to-b from-white to-[#f8fbff] px-3.5 py-2.5 text-right text-ink transition hover:border-brand hover:shadow-[0_0_0_4px_#0869ce14] focus-visible:border-brand focus-visible:shadow-[0_0_0_4px_#0869ce14]"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls="booking-service-options"
        onClick={() => setOpen((currentOpen) => !currentOpen)}
      >
        <span className="flex min-w-0 items-center gap-3">
          <strong className="truncate">{current?.name || "اختر الخدمة"}</strong>
          {current && (
            <small className="shrink-0 rounded-full bg-[#eaf5ff] px-2.5 py-1 text-[13px] font-extrabold text-brand">
              ${current.price}
            </small>
          )}
        </span>
        <ChevronDown open={open} />
      </button>

      {open && (
        <PickerMenu id="booking-service-options">
          {options.map((item) => (
            <PickerOption
              key={item.id}
              selected={value === item.id}
              onClick={() => {
                onChange(item.id);
                setOpen(false);
              }}
            >
              <span className="flex min-w-0 flex-col gap-0.5">
                <strong className="text-[15px]">{item.name}</strong>
                {item.services?.length > 0 && (
                  <small className="max-w-full truncate text-[11px] font-medium text-[#6a8199]">
                    {item.services.slice(0, 2).join(" · ")}
                  </small>
                )}
              </span>
              <span className="flex shrink-0 items-center gap-3">
                <strong className="text-sm whitespace-nowrap text-brand">${item.price}</strong>
                {value === item.id && (
                  <span className="grid size-[23px] shrink-0 place-items-center rounded-full bg-brand text-[13px] font-black text-white" aria-hidden="true">
                    ✓
                  </span>
                )}
              </span>
            </PickerOption>
          ))}
        </PickerMenu>
      )}
    </div>
  );
}

function CarPicker({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const query = value.trim().toLocaleLowerCase();
  const filtered = query
    ? cars.filter((brand) => brand.toLocaleLowerCase().includes(query))
    : cars;

  function handleKeyDown(event) {
    if (event.key === "Escape") {
      setOpen(false);
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((index) =>
        index < 0 ? 0 : Math.min(index + 1, Math.max(filtered.length - 1, 0)),
      );
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((index) => (index < 0 ? 0 : Math.max(index - 1, 0)));
      return;
    }
    if (event.key === "Enter" && open) {
      event.preventDefault();
      if (activeIndex >= 0 && filtered[activeIndex]) {
        onChange(filtered[activeIndex]);
      } else {
        const exactMatch = filtered.find(
          (brand) => brand.toLocaleLowerCase() === query,
        );
        if (exactMatch) onChange(exactMatch);
      }
      setOpen(false);
    }
  }

  return (
    <div
      className={`relative z-10 mt-1.5 min-w-0 [direction:rtl] ${open ? "z-30" : ""}`}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="flex min-h-[54px] w-full items-center gap-2 rounded-[14px] border border-[#a9bed3] bg-linear-to-b from-white to-[#f8fbff] px-3 transition focus-within:border-brand focus-within:shadow-[0_0_0_4px_#0869ce14]">
        <input
          className="m-0 min-h-[50px] w-full min-w-0 flex-1 border-0 bg-transparent p-0 text-base text-ink outline-none placeholder:text-right placeholder:text-[#536981] focus-visible:outline-none"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls="booking-car-options"
          aria-activedescendant={
            open && activeIndex >= 0 && filtered[activeIndex]
              ? `booking-car-option-${activeIndex}`
              : undefined
          }
          placeholder="ابحث عن نوع السيارة"
          autoComplete="off"
          maxLength={80}
          required
          value={value}
          onFocus={() => {
            setActiveIndex(-1);
            setOpen(true);
          }}
          onChange={(event) => {
            onChange(event.target.value);
            setActiveIndex(-1);
            setOpen(true);
          }}
          onKeyDown={handleKeyDown}
        />
        <button
          className="grid size-8 shrink-0 place-items-center rounded-[9px] border-0 bg-[#eef6ff] text-[#58718b] transition hover:bg-ice"
          type="button"
          aria-label="عرض أنواع السيارات"
          aria-expanded={open}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => {
            setActiveIndex(-1);
            setOpen((currentOpen) => !currentOpen);
          }}
        >
          <ChevronDown open={open} />
        </button>
      </div>

      {open && (
        <PickerMenu id="booking-car-options">
          {filtered.length > 0 ? (
            filtered.map((brand, index) => (
              <PickerOption
                id={`booking-car-option-${index}`}
                key={brand}
                selected={value === brand}
                active={index === activeIndex}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => {
                  onChange(brand);
                  setOpen(false);
                }}
              >
                <span>{brand}</span>
                {value === brand && (
                  <span className="grid size-[23px] shrink-0 place-items-center rounded-full bg-brand text-[13px] font-black text-white" aria-hidden="true">
                    ✓
                  </span>
                )}
              </PickerOption>
            ))
          ) : (
            <p className="m-0 px-2.5 py-3.5 text-center text-[13px] text-[#6a8199]">
              ما لقينا نوع سيارة مطابق. فيك تكتب نوع سيارتك وتكمل الحجز.
            </p>
          )}
        </PickerMenu>
      )}
    </div>
  );
}

function LocationChoiceIcon({ manual = false }) {
  return (
    <span className="grid size-[43px] shrink-0 place-items-center rounded-xl bg-[#eaf5ff] text-brand" aria-hidden="true">
      {manual ? (
        <svg className="size-[23px]" viewBox="0 0 24 24" fill="none">
          <path d="M12 20s7-4.2 7-10a7 7 0 1 0-14 0c0 5.8 7 10 7 10Z" stroke="currentColor" strokeWidth="1.8" />
          <path d="M9 10h6M12 7v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      ) : (
        <svg className="size-[23px]" viewBox="0 0 24 24" fill="none">
          <path d="M19 10.2c0 5.1-7 11-7 11s-7-5.9-7-11a7 7 0 1 1 14 0Z" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="12" cy="10" r="2.3" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      )}
    </span>
  );
}

export default function BookingWizard() {
  const { selected, select, step, setStep } = useBooking();
  const [fields, setFields] = useState(initial);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [advancing, setAdvancing] = useState(false);
  const [locating, setLocating] = useState(false);
  const locationRequestId = useRef(0);
  const advanceTimer = useRef(null);
  const [reference, setReference] = useState("");
  const plan = packages.find((item) => item.id === selected) ?? packages[0];

  useEffect(
    () => () => {
      if (advanceTimer.current !== null) {
        window.clearTimeout(advanceTimer.current);
      }
    },
    [],
  );

  function bind(key) {
    return {
      value: fields[key],
      onChange: (event) => {
        const value = event.target.value;
        setFields((current) => ({ ...current, [key]: value }));
      },
    };
  }

  function chooseManualLocation() {
    locationRequestId.current += 1;
    setLocating(false);
    setError("");
    setFields((current) => ({
      ...current,
      locationMode: "manual",
      latitude: null,
      longitude: null,
    }));
  }

  function useCurrentLocation() {
    setError("");
    if (!navigator.geolocation) {
      setError("متصفحك لا يدعم تحديد الموقع. اختار إدخال العنوان يدوياً.");
      return;
    }

    const requestId = locationRequestId.current + 1;
    locationRequestId.current = requestId;
    setLocating(true);
    setFields((current) => ({
      ...current,
      locationMode: "current",
      latitude: null,
      longitude: null,
    }));

    navigator.geolocation.getCurrentPosition(
      (position) => {
        if (requestId !== locationRequestId.current) return;
        const latitude = Number(position.coords.latitude.toFixed(6));
        const longitude = Number(position.coords.longitude.toFixed(6));
        setFields((current) => ({
          ...current,
          locationMode: "current",
          latitude,
          longitude,
        }));
        setLocating(false);
        setError("");
      },
      (geoError) => {
        if (requestId !== locationRequestId.current) return;
        setLocating(false);
        setFields((current) => ({
          ...current,
          locationMode: "",
          latitude: null,
          longitude: null,
        }));
        if (geoError.code === 1) {
          setError("إذن الوصول للموقع مرفوض. اسمح للمتصفح باستخدام موقعك أو اختار الإدخال اليدوي.");
        } else if (geoError.code === 2) {
          setError("تعذّر تحديد موقعك حالياً. جرّب مرة تانية أو أدخل العنوان يدوياً.");
        } else {
          setError("استغرق تحديد الموقع وقتاً طويلاً. جرّب مرة تانية أو أدخل العنوان يدوياً.");
        }
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 },
    );
  }

  function move(next) {
    setError("");
    setStep(next);
  }

  async function submit(event) {
    event.preventDefault();
    if (busy || advancing) return;

    const phone = fields.phone
      .replace(/[٠-٩]/g, (character) =>
        String("٠١٢٣٤٥٦٧٨٩".indexOf(character)),
      )
      .replace(/[ ()-]/g, "");

    if (!fields.name.trim() || !/^\+?[0-9]{7,15}$/.test(phone)) {
      setStep(0);
      setError("أدخل الاسم ورقم موبايل صحيح.");
      return;
    }

    if (!fields.car.trim()) {
      setStep(0);
      setError("اختار نوع السيارة أو اكتب اسمها.");
      return;
    }

    if (step === 0) {
      setFields((current) => ({
        ...current,
        date: current.date || localToday(),
      }));
      move(1);
      return;
    }

    const date = new Date(`${fields.date}T${fields.time}`);
    const hasCurrentLocation =
      fields.locationMode === "current" &&
      Number.isFinite(fields.latitude) &&
      Number.isFinite(fields.longitude);
    const hasManualLocation =
      fields.locationMode === "manual" && Boolean(fields.location.trim());

    if (
      (!hasCurrentLocation && !hasManualLocation) ||
      !(date.getTime() > Date.now())
    ) {
      setStep(1);
      setError("حدد موقعك الحالي أو أدخل العنوان يدوياً، واختار موعداً بالمستقبل.");
      return;
    }

    if (step === 1) {
      setAdvancing(true);
      advanceTimer.current = window.setTimeout(() => {
        advanceTimer.current = null;
        setAdvancing(false);
        move(2);
      }, 450);
      return;
    }

    setBusy(true);
    setError("");

    try {
      const result = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fields.name,
          car: fields.car,
          location:
            fields.locationMode === "current"
              ? "موقعي الحالي"
              : fields.location.trim(),
          locationMode: fields.locationMode,
          latitude:
            fields.locationMode === "current" ? fields.latitude : null,
          longitude:
            fields.locationMode === "current" ? fields.longitude : null,
          phone,
          plan: selected,
          date: date.toISOString(),
        }),
      });

      const data = await result.json();
      if (!result.ok) {
        setError(data.error || "تعذّر حفظ الطلب.");
        return;
      }

      setReference(data.id);
      setFields(initial);
      move(3);
    } catch {
      setError("تعذّر الاتصال. جرّب مرة تانية.");
    } finally {
      setBusy(false);
    }
  }

  const summary = [
    ["الاسم", fields.name],
    ["الموبايل", fields.phone],
    ["الباقة", `${plan.name} · $${plan.price}`],
    ["نوع السيارة", fields.car],
    [
      "الموقع",
      fields.locationMode === "current"
        ? "موقعي الحالي (GPS)"
        : fields.location,
    ],
    [
      "الموعد",
      fields.date &&
        new Date(`${fields.date}T${fields.time}`).toLocaleString("ar"),
    ],
  ];

  return (
    <section
      id="booking"
      className="my-14 rounded-[22px] border border-line bg-white p-[clamp(16px,4vw,48px)] shadow-[0_12px_38px_#123e6a14] min-[721px]:my-20"
    >
      <h2 className="mb-6 text-center text-[clamp(26px,3vw,42px)] font-extrabold">
        احجز <em>غسيلك</em>
      </h2>

      {step === 3 ? (
        <div className="rounded-xl bg-ice p-6 text-center" role="status">
          <h3 className="text-xl font-extrabold">وصل طلب حجزك</h3>
          <p className="my-3">
            رقم الطلب <bdi>{reference.slice(0, 8)}</bdi>
          </p>
          <button
            className="inline-flex min-h-11 items-center justify-center rounded-[10px] border border-brand bg-brand px-6 py-2.5 font-bold text-white transition hover:brightness-90"
            type="button"
            onClick={() => move(0)}
          >
            حجز جديد
          </button>
        </div>
      ) : (
        <form onSubmit={submit}>
          <ol className="relative mb-8 grid grid-cols-3 gap-1 before:absolute before:inset-x-[16.66%] before:top-5 before:border-t-2 before:border-line before:content-['']">
            {labels.map((label, index) => {
              const active = step === index;
              return (
                <li
                  className={`relative text-center ${active ? "text-brand" : "text-[#425b75]"}`}
                  key={label}
                  aria-current={active ? "step" : undefined}
                >
                  <span
                    className={`mx-auto mb-1.5 grid size-[42px] place-items-center rounded-full border-2 text-sm ${
                      active
                        ? "border-brand bg-brand text-white"
                        : "border-line bg-[#f5f9fe]"
                    }`}
                    aria-hidden="true"
                  >
                    {index + 1}
                  </span>
                  <strong className="text-[clamp(12px,1.65vw,18px)]">
                    {label}
                  </strong>
                </li>
              );
            })}
          </ol>

          <fieldset
            className="min-w-0 border-0 p-0 disabled:opacity-70"
            disabled={busy || advancing}
          >
            <legend className="sr-only">{labels[step]}</legend>

            {step === 0 && (
              <div className="grid grid-cols-1 gap-[clamp(10px,2.5vw,32px)] sm:grid-cols-2">
                <label className={labelClass}>
                  الاسم
                  <input
                    className={inputClass}
                    autoComplete="name"
                    placeholder="الاسم الكامل"
                    required
                    maxLength={100}
                    {...bind("name")}
                  />
                </label>

                <label className={labelClass}>
                  رقم الموبايل
                  <input
                    className={inputClass}
                    type="tel"
                    dir="ltr"
                    autoComplete="tel"
                    placeholder="أدخل رقم الموبايل"
                    required
                    maxLength={24}
                    {...bind("phone")}
                  />
                </label>

                <label className={labelClass}>
                  الباقة
                  <ServicePicker value={selected} onChange={select} />
                </label>

                <label className={labelClass}>
                  نوع السيارة
                  <CarPicker
                    value={fields.car}
                    onChange={(value) =>
                      setFields((current) => ({ ...current, car: value }))
                    }
                  />
                </label>
              </div>
            )}

            {step === 1 && (
              <div className="grid grid-cols-1 gap-[clamp(10px,2.5vw,32px)] sm:grid-cols-2">
                <div>
                  <span className={labelClass}>التاريخ والوقت</span>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    <input
                      className={`${inputClass} w-auto flex-[1_1_125px]`}
                      type="date"
                      aria-label="التاريخ"
                      min={localToday()}
                      required
                      {...bind("date")}
                    />
                    <input
                      className={`${inputClass} w-auto flex-[1_1_125px]`}
                      type="time"
                      aria-label="الوقت"
                      required
                      {...bind("time")}
                    />
                  </div>
                </div>

                <div className="col-span-full mt-0.5 flex min-w-0 flex-col gap-3">
                  <strong className="text-[clamp(16px,1.8vw,21px)] font-extrabold">
                    وين بدك نوصلك؟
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
                          {locating ? "عم نحدد موقعك…" : "استخدم موقعي الحالي"}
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
                        <span>يرجى الانتظار، عم نحدد موقعك…</span>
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
                            سيتم إرسال دبوس موقعك مع طلب الحجز.
                          </small>
                        </>
                      ) : (
                        <span>اضغط على الخيار مرة تانية لتحديد موقعك.</span>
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
                    موقعك يُستخدم لتحديد مكان الخدمة، ولا يُرسل إلا عند تأكيد الحجز.
                  </p>
                </div>
              </div>
            )}

            {step === 2 && (
              <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {summary.map(([key, value]) => (
                  <div className="rounded-xl bg-[#f4f9fe] p-[15px]" key={key}>
                    <dt className="text-[13px] text-[#506983]">{key}</dt>
                    <dd className="my-1.5 break-words font-bold">
                      {key === "الموقع" &&
                      fields.locationMode === "current" &&
                      Number.isFinite(fields.latitude) &&
                      Number.isFinite(fields.longitude) ? (
                        <>
                          {value}{" · "}
                          <a
                            className="font-extrabold text-brand underline underline-offset-4"
                            href={`https://www.google.com/maps?q=${fields.latitude},${fields.longitude}`}
                            target="_blank"
                            rel="noreferrer"
                          >
                            عرض الموقع على الخريطة
                          </a>
                        </>
                      ) : (
                        value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </fieldset>

          {error && (
            <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-sm font-medium text-red-700" role="alert">
              {error}
            </p>
          )}

          <div
            className="mt-5 flex w-full flex-nowrap items-center gap-2.5 sm:flex-wrap"
            aria-busy={busy || advancing}
          >
            <button
              className="inline-flex min-h-11 flex-1 items-center justify-center rounded-[10px] border border-brand bg-brand px-3 py-2.5 text-sm font-bold text-white transition hover:brightness-90 disabled:opacity-60 sm:flex-none sm:px-6 sm:text-base"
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
            </button>

            {step > 0 && (
              <button
                type="button"
                className="inline-flex min-h-11 flex-1 items-center justify-center rounded-[10px] border border-ink bg-white px-3 py-2.5 text-sm font-bold text-ink transition hover:bg-ice disabled:opacity-60 sm:flex-none sm:px-6 sm:text-base"
                disabled={busy || locating}
                onClick={() => {
                  if (advanceTimer.current !== null) {
                    window.clearTimeout(advanceTimer.current);
                    advanceTimer.current = null;
                  }
                  setAdvancing(false);
                  move(step - 1);
                }}
              >
                السابق
              </button>
            )}
          </div>
        </form>
      )}
    </section>
  );
}
