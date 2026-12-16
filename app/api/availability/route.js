import { createClient } from "@supabase/supabase-js";
import { packages } from "../../packages";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(request) {
  const { searchParams } = new URL(request.url);

  const date = searchParams.get("date");
  const plan = searchParams.get("plan");

  if (
    !date ||
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    !packages.some((p) => p.id === plan && !p.example)
  ) {
    return Response.json(
      { error: "بيانات غير صالحة" },
      { status: 400 }
    );
  }

  const parsedDate = new Date(`${date}T00:00:00Z`);

  if (
    !Number.isFinite(parsedDate.getTime()) ||
    parsedDate.toISOString().slice(0, 10) !== date
  ) {
    return Response.json(
      { error: "تاريخ غير صالح" },
      { status: 400 }
    );
  }

  try {
    const supabase = createClient(
      process.env.SUPABASE_URL,
      process.env.SUPABASE_SECRET_KEY,
      {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
        },
      }
    );

    const { data, error } = await supabase.rpc(
      "booking_slots",
      {
        p_date: date,
        p_package: plan,
      }
    );

    if (error) {
      console.error("Availability error:", error.code);

      return Response.json(
        { error: "تعذّر تحميل المواعيد" },
        { status: 503 }
      );
    }

    return Response.json(
      { slots: data },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch {
    return Response.json(
      { error: "تعذّر الاتصال" },
      { status: 503 }
    );
  }
}