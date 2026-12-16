"use client";

import { useEffect, useState } from "react";

export default function AvailableSlots({
  date,
  plan,
  value,
  onChange,
}) {
  const key = `${date}:${plan}`;
  const [snapshot, setSnapshot] = useState(null);

  useEffect(() => {
    if (!date || !plan) return;

    let active = true;
    let controller;

    async function load() {
      controller?.abort();

      const request = new AbortController();
      controller = request;

      try {
        const params = new URLSearchParams({ date, plan });

        const response = await fetch(
          `/api/availability?${params}`,
          {
            cache: "no-store",
            signal: request.signal,
          }
        );

        const data = await response.json();

        if (!response.ok || !Array.isArray(data.slots)) {
          throw new Error("Availability failed");
        }

        if (active && !request.signal.aborted) {
          setSnapshot({
            key,
            slots: data.slots,
            error: false,
          });
        }
      } catch {
        if (active && !request.signal.aborted) {
          setSnapshot({
            key,
            slots: [],
            error: true,
          });
        }
      }
    }

    load();

    const timer = window.setInterval(load, 15000);

    window.addEventListener("focus", load);

    return () => {
      active = false;
      controller?.abort();
      window.clearInterval(timer);
      window.removeEventListener("focus", load);
    };
  }, [date, plan, key]);

  const current =
    snapshot?.key === key ? snapshot : null;

  const slots = current?.slots || [];

  useEffect(() => {
    if (
      current &&
      !current.error &&
      value &&
      !slots.some(
        (item) => item.slot === value && item.available
      )
    ) {
      onChange("");
    }
  }, [current, slots, value, onChange]);

  if (!date) {
    return (
      <p className="text-sm text-slate-500">
        اختر التاريخ أولاً لعرض المواعيد.
      </p>
    );
  }

  return (
    <div className="mt-4 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <strong className="font-extrabold text-ink">
          الأوقات المتاحة
        </strong>

        <small className="text-slate-500">
          بتوقيت دمشق
        </small>
      </div>

      {!current ? (
        <p role="status" className="rounded-xl bg-ice p-4 text-center text-sm text-brand">
          جارٍ تحميل المواعيد المتاحة...
        </p>
      ) : current.error ? (
        <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-600">
          تعذّر تحميل المواعيد. ستتم إعادة المحاولة تلقائياً.
        </p>
      ) : (
        <>
          {!slots.some((slot) => slot.available) && (
            <p className="rounded-xl bg-amber-50 p-3 text-sm text-amber-800">
              لا توجد مواعيد متاحة في هذا اليوم، يرجى اختيار يوم آخر.
            </p>
          )}

          <div
            className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5"
            role="group"
            aria-label="المواعيد المتاحة"
          >
            {slots.map((item) => {
              const selected =
                value === item.slot && item.available;

              return (
                <button
                  key={item.slot}
                  type="button"
                  disabled={!item.available}
                  aria-pressed={selected}
                  onClick={() => onChange(item.slot)}
                  className={`flex min-h-[58px] flex-col items-center justify-center gap-1 rounded-xl border p-2 transition ${
                    !item.available
                      ? "cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400"
                      : selected
                        ? "border-brand bg-brand text-white shadow-md"
                        : "border-[#c9deef] bg-white text-brand hover:border-brand hover:bg-ice"
                  }`}
                >
                  <span
                    dir="ltr"
                    className={`text-sm font-extrabold ${
                      !item.available ? "line-through" : ""
                    }`}
                  >
                    {item.slot}
                  </span>

                  <small className="text-[10px]">
                    {!item.available
                      ? "غير متاح"
                      : selected
                        ? "✓ تم الاختيار"
                        : "متاح"}
                  </small>
                </button>
              );
            })}
          </div>
        </>
      )}

      <p className="text-xs leading-6 text-slate-500">
        يتم تأكيد الموعد بعد موافقة الإدارة.
      </p>
    </div>
  );
}