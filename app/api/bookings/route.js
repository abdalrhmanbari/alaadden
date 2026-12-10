import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { packages } from "../../packages";

export async function POST(request) {
  const data = await request.json().catch(() => null);
  const plan = packages.find((item) => item.id === data?.plan);
  const { name, car, location, phone, date } = data || {};
  if (
    typeof name !== "string" ||
    !name.trim() ||
    name.length > 100 ||
    !plan ||
    plan.example ||
    typeof car !== "string" ||
    !car.trim() ||
    car.length > 80 ||
    typeof location !== "string" ||
    !location.trim() ||
    location.length > 200 ||
    typeof phone !== "string" ||
    !/^\+?[0-9]{7,15}$/.test(phone) ||
    typeof date !== "string" ||
    !Number.isFinite(Date.parse(date)) ||
    Date.parse(date) <= Date.now()
  ) {
    return Response.json(
      { error: "تأكّد من الموقع ورقم الموبايل واختار موعداً بالمستقبل." },
      { status: 400 },
    );
  }
  const id = randomUUID();
  const dir =
    process.env.BOOKINGS_DIR || path.join(process.cwd(), "data", "bookings");
  try {
    await mkdir(dir, { recursive: true, mode: 0o700 });
    await writeFile(
      path.join(dir, id + ".json"),
      JSON.stringify({
        id,
        name: name.trim(),
        plan: plan.id,
        priceUSD: plan.price,
        car: car.trim(),
        location: location.trim(),
        phone,
        date: new Date(date).toISOString(),
        createdAt: new Date().toISOString(),
      }),
      { flag: "wx", mode: 0o600 },
    );
  } catch {
    return Response.json(
      { error: "تعذّر حفظ الطلب. جرّب مرة تانية." },
      { status: 503 },
    );
  }
  return Response.json({ id }, { status: 201 });
}
