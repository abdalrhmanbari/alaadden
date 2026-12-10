"use client";
import { useState } from "react";
import { cars, packages } from "../app/packages";

const labels = ["معلومات الحجز", "الموعد والموقع", "مراجعة وتأكيد"];
const initial = { name: "", phone: "", car: "", date: "", time: "", location: "" };

function localToday() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

export default function BookingWizard({ selected, select, step, setStep }) {
  const [fields, setFields] = useState(initial);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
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
      setError("اختار نوع السيارة أو اكتب اسم الماركة.");
      return;
    }
    if (step === 0) {
      setFields((current) => ({ ...current, date: current.date || localToday() }));
      move(1);
      return;
    }
    const date = new Date(fields.date + "T" + fields.time);
    if (!fields.location.trim() || !(date.getTime() > Date.now())) {
      setStep(1);
      setError("أدخل الموقع واختار موعداً بالمستقبل.");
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
          location: fields.location,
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
    ["الموقع", fields.location],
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
                  <select
                    value={selected}
                    onChange={(e) => select(e.target.value)}
                  >
                    {packages.filter((p) => !p.example).map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} · ${p.price}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  نوع السيارة
                  <span className="car-search">
                    <input
                      list="booking-car-brands"
                      placeholder="ابحث عن ماركة السيارة"
                      autoComplete="off"
                      maxLength={80}
                      required
                      {...bind("car")}
                    />
                  </span>
                  <datalist id="booking-car-brands">
                    {cars.map((brand) => <option key={brand} value={brand} />)}
                  </datalist>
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
                <label>
                  الموقع
                  <input
                    placeholder="الحي والشارع ورقم البناء"
                    required
                    maxLength={200}
                    {...bind("location")}
                  />
                </label>
              </div>
            )}
            {step === 2 && (
              <dl className="summary">
                {summary.map(([key, value]) => (
                  <div key={key}>
                    <dt>{key}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </fieldset>
          <p role="alert">{error}</p>
          <div className="bookingFoot">
            <button className="btn" disabled={busy}>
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
                disabled={busy}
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
