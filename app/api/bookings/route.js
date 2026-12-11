import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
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
      { error: "تأكّد من بيانات الحجز وحدد موقعك أو أدخل العنوان واختار موعداً بالمستقبل." },
      { status: 400 },
    );
  }

  const id = randomUUID();
  const dir =
    process.env.BOOKINGS_DIR || path.join(process.cwd(), "data", "bookings");
  const booking = {
    id,
    name: name.trim(),
    plan: plan.id,
    priceUSD: plan.price,
    car: car.trim(),
    locationMode: mode,
    location: mode === "current" ? "موقعي الحالي" : location.trim(),
    ...(mode === "current"
      ? {
          locationCoordinates: {
            latitude: Number(latitude.toFixed(6)),
            longitude: Number(longitude.toFixed(6)),
          },
          locationMapUrl: `https://www.google.com/maps?q=${latitude},${longitude}`,
        }
      : {}),
    phone,
    date: new Date(date).toISOString(),
    createdAt: new Date().toISOString(),
  };

  try {
    await mkdir(dir, { recursive: true, mode: 0o700 });
    await writeFile(path.join(dir, id + ".json"), JSON.stringify(booking), {
      flag: "wx",
      mode: 0o600,
    });
  } catch {
    return Response.json(
      { error: "تعذّر حفظ الطلب. جرّب مرة تانية." },
      { status: 503 },
    );
  }

  return Response.json({ id }, { status: 201 });
}
