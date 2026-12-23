import { packages } from "../app/packages";
import { createClient } from "@supabase/supabase-js";
import { telegramRequest } from "./telegram";

const adminIds = () => [process.env.TELEGRAM_CHAT_ID, "9166669359"].filter(Boolean);
const isAdmin = (id) => adminIds().includes(String(id));

const names = Object.fromEntries(packages.map(p => [p.id, p.name.trim()]));

function db() {
  return createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SECRET_KEY,
    {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    }
  );
}

function button(text, callback_data) {
  return { text, callback_data };
}

const back = [
  button("⬅ العودة إلى الإعدادات", "settings:menu"),
];

async function send(chatId, text, keyboard = [back]) {
  return telegramRequest("sendMessage", {
    chat_id: chatId,
    text,
    protect_content: true,
    reply_markup: {
      inline_keyboard: keyboard,
    },
  });
}

async function settings() {
  const { data, error } = await db()
    .from("site_settings")
    .select("*")
    .eq("id", 1)
    .single();

  if (error) throw error;

  return data;
}

async function updateSettings(values) {
  const { error } = await db()
    .from("site_settings")
    .update(values)
    .eq("id", 1);

  if (error) throw error;
}

export async function showSettings(chatId = process.env.TELEGRAM_CHAT_ID) {
  const s = await settings();

  return send(chatId, 
    [
      "⚙️ إعدادات الموقع",
      "",
      s.booking_enabled
        ? "🟢 استقبال الحجوزات مفعّل"
        : "🔴 استقبال الحجوزات متوقف",
      s.vacation_mode
        ? "🏖️ وضع العطلة مفعّل"
        : "✅ وضع العطلة غير مفعّل",
      "",
      `🕐 بداية الدوام: ${s.opening_time.slice(0, 5)}`,
      `🕐 نهاية الدوام: ${s.closing_time.slice(0, 5)}`,
      `🚐 مدة التنقل: ${s.travel_minutes} دقيقة`,
    ].join("\n"),
    [
      [
        button("💰 الأسعار", "settings:prices"),
        button("🕐 الدوام", "settings:hours"),
      ],
      [
        button("📅 إغلاق المواعيد", "settings:close"),
        button("🏖️ العطلات", "settings:holidays"),
      ],
      [
        button(
          s.vacation_mode
            ? "✅ إنهاء العطلة"
            : "🏖️ بدء العطلة",
          s.vacation_mode
            ? "settings:vacation_off"
            : "settings:vacation_on"
        ),
      ],
      [
        button(
          s.booking_enabled
            ? "🔴 إيقاف الحجوزات"
            : "🟢 استئناف الحجوزات",
          s.booking_enabled
            ? "settings:pause"
            : "settings:resume"
        ),
      ],
      [
        button("⬅ لوحة الإدارة", "admin:menu"),
      ],
    ]
  );
}

async function showPrices(chatId) {
  const { data, error } = await db()
    .from("package_prices")
    .select("*");

  if (error) throw error;

  return send(chatId, 
    "💰 أسعار الباقات\n\nاختر الباقة لتعديل سعرها.",
    [
      ...data.map((p) => [
        button(
          `${names[p.package_id]} — ${p.old_price && Number(p.old_price) > Number(p.price) ? p.old_price + " -> " : ""}${p.price} ل.س`,
          `settings:price:${p.package_id}`
        ),
      ]),
      back,
    ]
  );
}

function dateValid(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const d = new Date(`${value}T00:00:00Z`);

  return Number.isFinite(d.getTime()) &&
    d.toISOString().slice(0, 10) === value;
}

function timeValid(value) {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
}

async function addClosure(chatId, start, end, reason) {
  if (
    !Number.isFinite(Date.parse(start)) ||
    !Number.isFinite(Date.parse(end)) ||
    Date.parse(end) <= Date.parse(start) ||
    Date.parse(end) <= Date.now()
  ) {
    return send(chatId, "الفترة الزمنية غير صالحة.");
  }

  const supabase = db();

  const { count, error: checkError } = await supabase
    .from("bookings")
    .select("id", { count: "exact", head: true })
    .in("status", [
      "confirmed",
      "on_the_way",
      "in_progress",
    ])
    .filter(
      "reserved_period",
      "ov",
      `[${start},${end})`
    );

  if (checkError) throw checkError;

  if (count > 0) {
    return send(chatId, 
      "توجد حجوزات مؤكدة ضمن هذه الفترة. يرجى إدارتها أولاً."
    );
  }

  const { error } = await supabase
    .from("closed_periods")
    .insert({
      starts_at: start,
      ends_at: end,
      reason,
    });

  if (error) throw error;

  return send(chatId, "✅ تم حفظ الفترة المغلقة بنجاح.");
}

async function showHolidays(chatId) {
  const { data, error } = await db()
    .from("closed_periods")
    .select("*")
    .gt("ends_at", new Date().toISOString())
    .order("starts_at")
    .limit(30);

  if (error) throw error;

  const format = (value) =>
    new Date(value).toLocaleString("ar-SY", {
      timeZone: "Asia/Damascus",
      calendar: "gregory",
      numberingSystem: "latn",
      month: "numeric",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  return send(chatId, 
    [
      "🏖️ إدارة العطلات والفترات المغلقة",
      "",
      "لإغلاق يوم كامل، أرسل:",
      "/holiday YYYY-MM-DD",
      "",
      "مثال:",
      "/holiday 2027-01-01",
      "",
      "اضغط على أي فترة أدناه لإتاحة مواعيدها مجدداً.",
    ].join("\n"),
    [
      ...data.map((p) => [
        button(
          `فتح: ${format(p.starts_at)}`,
          `settings:remove:${p.id}`
        ),
      ]),
      back,
    ]
  );
}

export async function handleSettingsCallback(callback) {
  const chatId = callback.message?.chat?.id;
  if (
    
    !isAdmin(callback.from?.id) ||
    !isAdmin(callback.message?.chat?.id) ||
    callback.message?.chat?.type !== "private"
  ) return;

  await telegramRequest("answerCallbackQuery", {
    callback_query_id: callback.id,
  });

  const [, action, argument] =
    (callback.data || "").split(":");

  try {
    if (action === "menu") return await showSettings(chatId);
    if (action === "prices") return await showPrices(chatId);
    if (action === "holidays") return await showHolidays(chatId);

    if (action === "price" && names[argument]) {
      return await send(chatId, 
        [
          `تعديل سعر: ${names[argument]}`,
          "",
          "أرسل الأمر التالي مع السعر الجديد:",
          `/price ${argument} 4000 3500`,
        ].join("\n")
      );
    }

    if (action === "hours") {
      return await send(chatId, 
        [
          "🕐 تعديل ساعات العمل",
          "",
          "أرسل الأمر مع وقت البداية والنهاية:",
          "/hours 08:00 20:00",
          "",
          "جميع الأوقات بتوقيت دمشق.",
        ].join("\n")
      );
    }

    if (action === "close") {
      return await send(chatId, 
        [
          "📅 إغلاق فترة زمنية محددة",
          "",
          "أرسل التاريخ ووقت البداية والنهاية:",
          "/close 2027-01-01 10:00 14:00",
          "",
          "جميع الأوقات بتوقيت دمشق.",
        ].join("\n")
      );
    }

    const changes = {
      pause: { booking_enabled: false },
      resume: { booking_enabled: true },
      vacation_on: { vacation_mode: true },
      vacation_off: { vacation_mode: false },
    };

    if (Object.hasOwn(changes, action)) {
      await updateSettings(changes[action]);
      return await showSettings(chatId);
    }

    if (
      action === "remove" &&
      /^[0-9a-f-]{36}$/.test(argument || "")
    ) {
      const { error } = await db()
        .from("closed_periods")
        .delete()
        .eq("id", argument);

      if (error) throw error;

      return await send(chatId, 
        "✅ تم إلغاء إغلاق الفترة المحددة."
      );
    }

    return await send(chatId, "الإجراء المطلوب غير صالح.");
  } catch {
    return await send(chatId, 
      "تعذّر تنفيذ الإجراء. يرجى المحاولة مرة أخرى."
    );
  }
}

export async function handleSettingsMessage(message) {
  const chatId = message.chat?.id;
  if (
    
    message.chat?.type !== "private" ||
    !isAdmin(message.chat?.id) ||
    !isAdmin(message.from?.id)
  ) return false;

  const args = (message.text || "").trim().split(/\s+/);
  const command = args[0].split("@")[0];

  if (![
    "/settings",
    "/price",
    "/hours",
    "/holiday",
    "/close",
  ].includes(command)) return false;

  try {
    if (command === "/settings") {
      await showSettings(chatId);
    }

    if (command === "/price") {
      const [, id, value, discounted] = args;
      const price = Number(discounted ?? value);
      const oldPrice = discounted !== undefined ? Number(value) : null;

      if (
        ![3, 4].includes(args.length) ||
        (oldPrice !== null && (!Number.isFinite(oldPrice) || oldPrice <= price || oldPrice > 999999999)) ||
        !Object.hasOwn(names, id) ||
        !Number.isFinite(price) ||
        price <= 0 ||
        price > 999999999
      ) {
        await send(chatId, "يرجى إدخال سعر صالح.");
      } else {
        const { error } = await db()
          .from("package_prices")
          .update({ price, old_price: oldPrice })
          .eq("package_id", id);

        if (error) throw error;

        await send(chatId, 
          `✅ تم تحديث سعر ${names[id]} إلى ${price} ل.س.`
        );
      }
    }

    if (command === "/hours") {
      const [, start, end] = args;

      if (
        !timeValid(start || "") ||
        !timeValid(end || "") ||
        start >= end
      ) {
        await send(chatId, "يرجى إدخال ساعات عمل صالحة.");
      } else {
        await updateSettings({
          opening_time: start,
          closing_time: end,
        });

        await send(chatId, "✅ تم تحديث ساعات العمل.");
      }
    }

    if (command === "/holiday") {
      const date = args[1] || "";

      if (!dateValid(date)) {
        await send(chatId, "يرجى إدخال تاريخ صالح.");
      } else {
        const next = new Date(`${date}T00:00:00Z`);
        next.setUTCDate(next.getUTCDate() + 1);

        const tomorrow = next.toISOString().slice(0, 10);

        await addClosure(chatId, 
          new Date(`${date}T00:00:00+03:00`).toISOString(),
          new Date(`${tomorrow}T00:00:00+03:00`).toISOString(),
          "عطلة"
        );
      }
    }

    if (command === "/close") {
      const [, date, start, end] = args;

      if (
        !dateValid(date || "") ||
        !timeValid(start || "") ||
        !timeValid(end || "") ||
        start >= end
      ) {
        await send(chatId, "يرجى إدخال فترة زمنية صالحة.");
      } else {
        await addClosure(chatId, 
          new Date(`${date}T${start}:00+03:00`).toISOString(),
          new Date(`${date}T${end}:00+03:00`).toISOString(),
          "فترة مغلقة"
        );
      }
    }
  } catch {
    await send(chatId, 
      "تعذّر حفظ التعديل. يرجى المحاولة مرة أخرى."
    );
  }

  return true;
}
