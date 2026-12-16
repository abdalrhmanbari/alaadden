import { useEffect, useRef, useState } from "react";
import { useCatalog } from "../CatalogContext";
import { useBooking } from "../BookingContext";
import { initial, localToday } from "./constants";

export default function useBookingWizard() {
  const { packages } = useCatalog();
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

  function setField(key, value) {
    setFields((current) => ({ ...current, [key]: value }));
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
      setError("متصفحك لا يدعم تحديد الموقع. يرجى اختيار إدخال العنوان يدوياً.");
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
          setError("تم رفض إذن الوصول إلى الموقع. يرجى السماح للمتصفح بتحديد موقعك أو إدخال العنوان يدوياً.");
        } else if (geoError.code === 2) {
          setError("تعذّر تحديد موقعك حالياً. يرجى المحاولة مرة أخرى أو إدخال العنوان يدوياً.");
        } else {
          setError("استغرق تحديد الموقع وقتاً طويلاً. يرجى المحاولة مرة أخرى أو إدخال العنوان يدوياً.");
        }
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 },
    );
  }

  function move(next) {
    setError("");
    setStep(next);
  }

  function goPrevious() {
    if (advanceTimer.current !== null) {
      window.clearTimeout(advanceTimer.current);
      advanceTimer.current = null;
    }
    setAdvancing(false);
    move(step - 1);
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
      setError("يرجى إدخال الاسم ورقم هاتف صحيح.");
      return;
    }

    if (!fields.car.trim()) {
      setStep(0);
      setError("يرجى اختيار نوع السيارة أو إدخال اسمها.");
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

    const date = new Date(`${fields.date}T${fields.time}+03:00`);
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
      setError("حدّد موقعك الحالي أو أدخل العنوان يدوياً، واختر موعداً مستقبلياً.");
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
      const params = new URLSearchParams({
        date: fields.date,
        plan: selected,
      });

      const availabilityResponse = await fetch(
        `/api/availability?${params}`,
        { cache: "no-store" }
      );

      const availability = await availabilityResponse.json();

      if (!availabilityResponse.ok) {
        setError("تعذّر التحقق من الموعد. يرجى المحاولة مرة أخرى.");
        return;
      }

      if (!availability.slots?.some(
        (item) => item.slot === fields.time && item.available
      )) {
        setField("time", "");
        setStep(1);
        setError("هذا الموعد لم يعد متاحاً. يرجى اختيار موعد آخر.");
        return;
      }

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
          expectedPrice: plan.price,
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
      setError("تعذّر الاتصال. يرجى المحاولة مرة أخرى.");
    } finally {
      setBusy(false);
    }
  }

  const summary = [
    ["الاسم", fields.name],
    ["رقم الهاتف", fields.phone],
    ["الباقة", `${plan.name} · ${plan.price} ل.س`],
    ["مدة الخدمة التقريبية", plan.durationLabel || ""],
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
        new Date(`${fields.date}T${fields.time}+03:00`).toLocaleString("ar-SY", { timeZone: "Asia/Damascus", calendar: "gregory" }),
    ],
  ];

  return {
    selected,
    select,
    step,
    fields,
    error,
    busy,
    advancing,
    locating,
    reference,
    plan,
    summary,
    bind,
    setField,
    chooseManualLocation,
    useCurrentLocation,
    submit,
    move,
    goPrevious,
  };
}
