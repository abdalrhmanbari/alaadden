import { sendBookingNotification } from "../../../lib/telegram";
import { createClient } from "@supabase/supabase-js";

import { randomUUID } from "node:crypto";
import { packages } from "../../packages";

export async function POST(request) {
  const data = await request.json().catch(() => null);
  const plan = packages.find((item) => item.id === data?.plan);
  const {
    name,
    car,
    location,
    locationMode,
    latitude,
    longitude,
    phone,
    date,
  } = data || {};

  const mode = locationMode === "current" ? "current" : "manual";
  const validCurrentLocation =
    mode === "current" &&
    typeof latitude === "number" &&
    Number.isFinite(latitude) &&
    latitude >= -90 &&
    latitude <= 90 &&
    typeof longitude === "number" &&
    Number.isFinite(longitude) &&
    longitude >= -180 &&
    longitude <= 180;
  const validManualLocation =
    mode === "manual" &&
    typeof location === "string" &&
    Boolean(location.trim()) &&
    location.length <= 200;

  if (
    typeof name !== "string" ||
    !name.trim() ||
    name.length > 100 ||
    !plan ||
    plan.example ||
    typeof car !== "string" ||
    !car.trim() ||
    car.length > 80 ||
    (!validCurrentLocation && !validManualLocation) ||
    typeof phone !== "string" ||
    !/^\+?[0-9]{7,15}$/.test(phone) ||
    typeof date !== "string" ||
    !Number.isFinite(Date.parse(date)) ||
    Date.parse(date) <= Date.now()
  ) {
    return Response.json(
      { error: "تأكّد من بيانات الحجز وحدد موقعك أو أدخل العنوان واختر موعداً مستقبلياً." },
      { status: 400 },
    );
  }


  const id = randomUUID();

  try {
    const supabase = createClient(
      process.env.SUPABASE_URL,
      process.env.SUPABASE_SECRET_KEY,
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
          detectSessionInUrl: false,
        },
      }
    );

    if (
      data.expectedPrice !== undefined &&
      (
        typeof data.expectedPrice !== "number" ||
        !Number.isFinite(data.expectedPrice) ||
        data.expectedPrice <= 0
      )
    ) {
      return Response.json(
        { error: "السعر المحدد غير صالح." },
        { status: 400 }
      );
    }

    const booking = {
      id,
      name: name.trim(),
      phone,
      car: car.trim(),
      package_id: plan.id,
      package_name: plan.name,
      price: data.expectedPrice ?? plan.price,
      duration_minutes: plan.durationMinutes,
      duration_label: plan.durationLabel,
      currency: process.env.BOOKING_CURRENCY || "USD",
      location_mode: mode,
      location: mode === "current" ? "موقعي الحالي" : location.trim(),
      latitude: mode === "current" ? latitude : null,
      longitude: mode === "current" ? longitude : null,
      map_url: mode === "current"
        ? `https://www.google.com/maps?q=${latitude},${longitude}`
        : null,
      appointment_at: new Date(date).toISOString(),
      status: "pending",
    };

    const { error } = await supabase
      .from("bookings")
      .insert(booking);

    if (error) {
      const message = error.message || "";

      if (message.includes("BOOKING_DISABLED")) {
        return Response.json(
          { error: "استقبال الحجوزات متوقف مؤقتاً." },
          { status: 503 }
        );
      }

      if (message.includes("PRICE_CHANGED")) {
        return Response.json(
          { error: "تم تحديث سعر الباقة. يرجى مراجعة السعر الجديد وإعادة إرسال الطلب." },
          { status: 409 }
        );
      }

      if (message.includes("CLOSED_PERIOD")) {
        return Response.json(
          { error: "الخدمة غير متاحة خلال الفترة المحددة. يرجى اختيار موعد آخر." },
          { status: 409 }
        );
      }
      if (error.code === "23P01") {
        return Response.json(
          {
            error: "هذا الموعد محجوز، يرجى اختيار موعد آخر."
          },
          { status: 409 }
        );
      }

      if (error.message?.includes("OUTSIDE_WORKING_HOURS")) {
        return Response.json(
          {
            error: "الموعد المحدد خارج ساعات العمل الحالية. يرجى اختيار موعد آخر."
          },
          { status: 400 }
        );
      }

      if (error.message?.includes("PAST_APPOINTMENT")) {
        return Response.json(
          { error: "يرجى اختيار موعد مستقبلي." },
          { status: 400 }
        );
      }

      if (error.message?.includes("INVALID_PACKAGE")) {
        return Response.json(
          { error: "الباقة المختارة غير صالحة." },
          { status: 400 }
        );
      }
      console.error("Booking insert failed:", error.code);

      return Response.json(
        { error: "تعذّر حفظ الحجز. يرجى المحاولة مرة أخرى." },
        { status: 503 }
      );
    }

    await sendBookingNotification(booking);

    return Response.json({ id }, { status: 201 });

  } catch {
    return Response.json(
      { error: "تعذّر الاتصال بنظام الحجز." },
      { status: 503 }
    );
  }
}