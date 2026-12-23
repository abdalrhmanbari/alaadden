import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET() {
  try {
    const db = createClient(
      process.env.SUPABASE_URL,
      process.env.SUPABASE_SECRET_KEY,
      {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
        },
      }
    );

    const [prices, settings] = await Promise.all([
      db.from("package_prices").select("package_id,price,old_price"),
      db.from("site_settings")
        .select("booking_enabled,vacation_mode,opening_time,closing_time")
        .eq("id", 1)
        .single(),
    ]);

    if (prices.error || settings.error) {
      throw new Error("Catalog unavailable");
    }

    return Response.json({
      prices: prices.data,
      settings: settings.data,
    }, {
      headers: { "Cache-Control": "no-store" },
    });

  } catch {
    return Response.json(
      { error: "تعذّر تحميل إعدادات الخدمات." },
      { status: 503 }
    );
  }
}