"use client";
import { useRef, useState } from "react";
import { cars, packages } from "../app/packages";

const labels = ["معلومات الحجز", "الموعد والموقع", "مراجعة وتأكيد"];
const initial = { name: "", phone: "", car: "", date: "", time: "", location: "", locationMode: "", latitude: null, longitude: null };

function localToday() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

function ChevronDown() {
  return (
    <svg className="booking-picker__chevron" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="m5 7.5 5 5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ServicePicker({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const options = packages.filter((item) => !item.example);
  const current = options.find((item) => item.id === value);

  return (
    <div
      className={`booking-picker booking-picker--service${open ? " is-open" : ""}`}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <button
        type="button"
        className="booking-picker__trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls="booking-service-options"
        onClick={() => setOpen((currentOpen) => !currentOpen)}
      >
        <span className="booking-picker__value">
          <strong>{current?.name || "\u0627\u062e\u062a\u0631 \u0627\u0644\u062e\u062f\u0645\u0629"}</strong>
          {current && <small>${current.price}</small>}
        </span>
        <ChevronDown />
      </button>
      {open && (
        <div id="booking-service-options" className="booking-picker__menu" role="listbox">
          {options.map((item) => (
            <button
              key={item.id}
              type="button"
              role="option"
              aria-selected={value === item.id}
              className="booking-picker__option"
              onClick={() => {
                onChange(item.id);
                setOpen(false);
              }}
            >
              <span className="booking-picker__option-main">
                <strong>{item.name}</strong>
                {item.services?.length > 0 && <small>{item.services.slice(0, 2).join(" · ")}</small>}
              </span>
              <span className="booking-picker__option-end">
                <strong className="booking-picker__price">${item.price}</strong>
                {value === item.id && <span className="booking-picker__check" aria-hidden="true">✓</span>}
              </span>
            </button>
          ))}
        </div>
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
      setActiveIndex((index) => index < 0 ? 0 : Math.min(index + 1, Math.max(filtered.length - 1, 0)));
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((index) => index < 0 ? 0 : Math.max(index - 1, 0));
      return;
    }
    if (event.key === "Enter" && open) {
      event.preventDefault();
      if (activeIndex >= 0 && filtered[activeIndex]) {
        onChange(filtered[activeIndex]);
      } else {
        const exactMatch = filtered.find((brand) => brand.toLocaleLowerCase() === query);
        if (exactMatch) onChange(exactMatch);
      }
      setOpen(false);
    }
  }

  return (
    <div
      className={`booking-picker booking-picker--car${open ? " is-open" : ""}`}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="booking-picker__car-control">
        <input
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls="booking-car-options"
          aria-activedescendant={open && activeIndex >= 0 && filtered[activeIndex] ? `booking-car-option-${activeIndex}` : undefined}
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
          type="button"
          aria-label="\u0639\u0631\u0636 \u0623\u0646\u0648\u0627\u0639 \u0627\u0644\u0633\u064a\u0627\u0631\u0627\u062a"
          aria-expanded={open}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => {
            setActiveIndex(-1);
            setOpen((currentOpen) => !currentOpen);
          }}
        >
          <ChevronDown />
        </button>
      </div>
      {open && (
        <div id="booking-car-options" className="booking-picker__menu" role="listbox">
          {filtered.length > 0 ? filtered.map((brand, index) => (
            <button
              id={`booking-car-option-${index}`}
              key={brand}
              type="button"
              role="option"
              aria-selected={value === brand}
              data-active={index === activeIndex}
              className="booking-picker__option booking-picker__car-option"
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => {
                onChange(brand);
                setOpen(false);
              }}
            >
              <span>{brand}</span>
              {value === brand && <span className="booking-picker__check" aria-hidden="true">✓</span>}
            </button>
          )) : (
            <p className="booking-picker__empty">{ "\u0645\u0627 \u0644\u0642\u064a\u0646\u0627 \u0646\u0648\u0639 \u0633\u064a\u0627\u0631\u0629 \u0645\u0637\u0627\u0628\u0642. \u0641\u064a\u0643 \u062a\u0643\u062a\u0628 \u0646\u0648\u0639 \u0633\u064a\u0627\u0631\u062a\u0643 \u0648\u062a\u0643\u0645\u0644 \u0627\u0644\u062d\u062c\u0632." }</p>
          )}
        </div>
      )}
    </div>
  );
}

export default function BookingWizard({ selected, select, step, setStep }) {
  const [fields, setFields] = useState(initial);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [locating, setLocating] = useState(false);
  const locationRequestId = useRef(0);
  const [reference, setReference] = useState("");
  const plan = packages.find((item) => item.id === selected);
  function bind(key) {
    return {
      value: fields[key],
      onChange: (e) => {
        const value = e.target.value;
        setFields((current) => ({ ...current, [key]: value }));
      },
    };
  }
  function chooseManualLocation() {
    locationRequestId.current += 1;
    setLocating(false);
    setError("");
    setFields((current) => ({ ...current, locationMode: "manual", latitude: null, longitude: null }));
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
    setFields((current) => ({ ...current, locationMode: "current", latitude: null, longitude: null }));
    navigator.geolocation.getCurrentPosition(
      (position) => {
        if (requestId !== locationRequestId.current) return;
        const latitude = Number(position.coords.latitude.toFixed(6));
        const longitude = Number(position.coords.longitude.toFixed(6));
        setFields((current) => ({ ...current, locationMode: "current", latitude, longitude }));
        setLocating(false);
        setError("");
      },
      (geoError) => {
        if (requestId !== locationRequestId.current) return;
        setLocating(false);
        setFields((current) => ({ ...current, locationMode: "", latitude: null, longitude: null }));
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
    if (busy) return;
    const phone = fields.phone
      .replace(/[٠-٩]/g, (c) => String("٠١٢٣٤٥٦٧٨٩".indexOf(c)))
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
      setFields((current) => ({ ...current, date: current.date || localToday() }));
      move(1);
      return;
    }
    const date = new Date(fields.date + "T" + fields.time);
    const hasCurrentLocation = fields.locationMode === "current"
      && Number.isFinite(fields.latitude)
      && Number.isFinite(fields.longitude);
    const hasManualLocation = fields.locationMode === "manual" && Boolean(fields.location.trim());
    if ((!hasCurrentLocation && !hasManualLocation) || !(date.getTime() > Date.now())) {
      setStep(1);
      setError("حدد موقعك الحالي أو أدخل العنوان يدوياً، واختار موعداً بالمستقبل.");
      return;
    }
    if (step === 1) {
      move(2);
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
          location: fields.locationMode === "current" ? "موقعي الحالي" : fields.location.trim(),
          locationMode: fields.locationMode,
          latitude: fields.locationMode === "current" ? fields.latitude : null,
          longitude: fields.locationMode === "current" ? fields.longitude : null,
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
    ["الباقة", plan.name + " · $" + plan.price],
    ["نوع السيارة", fields.car],
    ["الموقع", fields.locationMode === "current" ? "موقعي الحالي (GPS)" : fields.location],
    ["الموعد", fields.date && new Date(fields.date + "T" + fields.time).toLocaleString("ar")],
  ];
  return (
    <section id="booking">
      <h2>احجز غسيلك</h2>
      {step === 3 ? (
        <div className="receipt" role="status">
          <h3>وصل طلب حجزك</h3>
          <p>
            رقم الطلب <bdi>{reference.slice(0, 8)}</bdi>
          </p>
          <button className="btn" onClick={() => move(0)}>
            حجز جديد
          </button>
        </div>
      ) : (
        <form onSubmit={submit}>
          <ol className="progress">
            {labels.map((label, i) => (
              <li key={label} aria-current={step === i ? "step" : undefined}>
                <span aria-hidden="true">{i + 1}</span>
                <strong>{label}</strong>
              </li>
            ))}
          </ol>
          <fieldset disabled={busy}>
            <legend className="sr-only">{labels[step]}</legend>
            {step === 0 && (
              <div className="fields">
                <label>
                  الاسم
                  <input
                    autoComplete="name"
                    placeholder="الاسم الكامل"
                    required
                    maxLength={100}
                    {...bind("name")}
                  />
                </label>
                <label>
                  رقم الموبايل
                  <input
                    type="tel"
                    dir="ltr"
                    autoComplete="tel"
                    placeholder="أدخل رقم الموبايل"
                    required
                    maxLength={24}
                    {...bind("phone")}
                  />
                </label>
                <label>
                  الباقة
                  <ServicePicker value={selected} onChange={select} />
                </label>
                <label>
                  نوع السيارة
                  <CarPicker
                    value={fields.car}
                    onChange={(value) => setFields((current) => ({ ...current, car: value }))}
                  />
                </label>
              </div>
            )}
            {step === 1 && (
              <div className="fields">
                <div className="appointment">
                  <span>التاريخ والوقت</span>
                  <div className="appointment-inputs">
                    <input type="date" aria-label="التاريخ" min={localToday()} required {...bind("date")} />
                    <input type="time" aria-label="الوقت" required {...bind("time")} />
                  </div>
                </div>
                <div className="booking-location">
                  <strong className="booking-location__title">وين بدك نوصلك؟</strong>
                  <div className="booking-location__choices" role="group" aria-label="طريقة تحديد الموقع">
                    <button
                      type="button"
                      className="booking-location__choice"
                      aria-pressed={fields.locationMode === "current"}
                      disabled={locating}
                      onClick={useCurrentLocation}
                    >
                      <span className="booking-location__icon" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none"><path d="M19 10.2c0 5.1-7 11-7 11s-7-5.9-7-11a7 7 0 1 1 14 0Z" stroke="currentColor" strokeWidth="1.8"/><circle cx="12" cy="10" r="2.3" stroke="currentColor" strokeWidth="1.8"/></svg>
                      </span>
                      <span className="booking-location__choice-copy">
                        <strong>{locating ? "عم نحدد موقعك…" : "استخدم موقعي الحالي"}</strong>
                        <small>تحديد تلقائي عبر GPS</small>
                      </span>
                    </button>
                    <button
                      type="button"
                      className="booking-location__choice"
                      aria-pressed={fields.locationMode === "manual"}
                      onClick={chooseManualLocation}
                    >
                      <span className="booking-location__icon" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none"><path d="M12 20s7-4.2 7-10a7 7 0 1 0-14 0c0 5.8 7 10 7 10Z" stroke="currentColor" strokeWidth="1.8"/><path d="M9 10h6M12 7v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
                      </span>
                      <span className="booking-location__choice-copy">
                        <strong>إدخال العنوان يدوياً</strong>
                        <small>المدينة والحي والشارع</small>
                      </span>
                    </button>
                  </div>
                  {fields.locationMode === "current" && (
                    <div className="booking-location__status" aria-live="polite">
                      {locating ? (
                        <span>يرجى الانتظار، عم نحدد موقعك…</span>
                      ) : Number.isFinite(fields.latitude) && Number.isFinite(fields.longitude) ? (
                        <>
                          <span>تم تحديد موقعك بنجاح.</span>
                          <a href={`https://www.google.com/maps?q=${fields.latitude},${fields.longitude}`} target="_blank" rel="noreferrer">معاينة الموقع على الخريطة</a>
                          <small>سيتم إرسال دبوس موقعك مع طلب الحجز.</small>
                        </>
                      ) : (
                        <span>اضغط على الخيار مرة تانية لتحديد موقعك.</span>
                      )}
                    </div>
                  )}
                  {fields.locationMode === "manual" && (
                    <label className="booking-location__manual">
                      العنوان بالتفصيل
                      <input
                        placeholder="المدينة، الحي، الشارع، رقم البناء"
                        maxLength={200}
                        required
                        {...bind("location")}
                      />
                    </label>
                  )}
                  <p className="booking-location__privacy">موقعك يُستخدم لتحديد مكان الخدمة، ولا يُرسل إلا عند تأكيد الحجز.</p>
                </div>
              </div>
            )}
            {step === 2 && (
              <dl className="summary">
                {summary.map(([key, value]) => (
                  <div key={key}>
                    <dt>{key}</dt>
                    <dd>
                      {key === "الموقع" && fields.locationMode === "current" && Number.isFinite(fields.latitude) && Number.isFinite(fields.longitude) ? (
                        <>
                          {value}{" · "}
                          <a href={`https://www.google.com/maps?q=${fields.latitude},${fields.longitude}`} target="_blank" rel="noreferrer">عرض الموقع على الخريطة</a>
                        </>
                      ) : value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </fieldset>
          <p role="alert">{error}</p>
          <div className="bookingFoot">
            <button className="btn" disabled={busy || locating}>
              {step < 2
                ? "التالي ←"
                : busy
                  ? "عم نرسل الطلب…"
                  : "تأكيد وإرسال الطلب"}
            </button>
            {step > 0 && (
              <button
                type="button"
                className="btn outline"
                disabled={busy || locating}
                onClick={() => move(step - 1)}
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
