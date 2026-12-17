import {
  handleSettingsMessage,
  handleSettingsCallback,
} from "../../../../lib/telegram-settings";

import {
  handleAdminMessage,
  handleAdminCallback,
} from "../../../../lib/telegram-admin";

import { createClient } from "@supabase/supabase-js";
import { timingSafeEqual } from "node:crypto";

import {
  telegramRequest,
  buildBookingMessage,
  buildBookingKeyboard,
  TRANSITIONS,
  STATUS_LABELS,
} from "../../../../lib/telegram";

export const runtime = "nodejs";

export async function POST(request) {
  const expected = process.env.TELEGRAM_WEBHOOK_SECRET;
  const received = request.headers.get(
    "x-telegram-bot-api-secret-token"
  );

  if (!expected || !received) {
    return new Response("Unauthorized", { status: 401 });
  }

  const a = Buffer.from(expected);
  const b = Buffer.from(received);

  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    return new Response("Unauthorized", { status: 401 });
  }

  const update = await request.json().catch(() => null);
  if (update?.message) {
    if (!(await handleSettingsMessage(update.message))) await handleAdminMessage(update.message);
    return Response.json({ ok: true });
  }

  const callback = update?.callback_query;

  if (!callback) {
    return Response.json({ ok: true });
  }

  const answer = async (text) => {
    await telegramRequest("answerCallbackQuery", {
      callback_query_id: callback.id,
      text,
    });
  };

  const adminIds = [process.env.TELEGRAM_CHAT_ID, "9166669359"].filter(Boolean);
  const isAdmin = (id) => adminIds.includes(String(id));

  if (
    
    !isAdmin(callback.from?.id) ||
    !isAdmin(callback.message?.chat?.id) ||
    callback.message?.chat?.type !== "private"
  ) {
    await answer("غير مصرّح لك بتنفيذ هذا الإجراء.");
    return Response.json({ ok: true });
  }

  if (callback.data?.startsWith("settings:")) {
    await handleSettingsCallback(callback);
    return Response.json({ ok: true });
  }

  if (callback.data?.startsWith("admin:")) {
    await handleAdminCallback(callback);
    return Response.json({ ok: true });
  }

  const match = /^b:([0-9a-f-]{36}):([a-z_]+)$/.exec(
    callback.data || ""
  );

  if (!match) {
    await answer("طلب غير صالح");
    return Response.json({ ok: true });
  }

  const [, id, nextStatus] = match;

  if (!Object.hasOwn(STATUS_LABELS, nextStatus)) {
    await answer("حالة غير صالحة");
    return Response.json({ ok: true });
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

    const { data: current, error } = await supabase
      .from("bookings")
      .select("*")
      .eq("id", id)
      .single();

    if (error || !current) {
      await answer("تعذّر العثور على الحجز");
      return Response.json({ ok: true });
    }

    let booking = current;

    const allowed = TRANSITIONS[current.status] || [];

    if (allowed.includes(nextStatus)) {
      const { data: updated, error: updateError } =
        await supabase
          .from("bookings")
          .update({ status: nextStatus })
          .eq("id", id)
          .eq("status", current.status)
          .select()
          .maybeSingle();

      if (updateError) {
        if (updateError.code === "23P01") {
          await answer(
            "هذا الموعد محجوز. لا يمكن تأكيد الحجز."
          );

          return Response.json({ ok: true });
        }
        await answer("تعذّر تحديث الحجز");
        return Response.json({ ok: true });
      }

      if (!updated) {
        await answer("تم تعديل الحجز مسبقاً");
        return Response.json({ ok: true });
      }

      booking = updated;

      await answer("تم تحديث حالة الحجز");
    } else {
      await answer("لا يمكن تنفيذ هذا الإجراء في حالة الحجز الحالية.");
    }

    await telegramRequest("editMessageText", {
      chat_id: callback.message.chat.id,
      message_id: callback.message.message_id,
      text: buildBookingMessage(booking),
      reply_markup: buildBookingKeyboard(booking),
    });

    return Response.json({ ok: true });
  } catch {
    console.error("Telegram webhook failed");
    await answer("حدث خطأ. يرجى المحاولة مرة أخرى.");
    return Response.json({ ok: true });
  }
}