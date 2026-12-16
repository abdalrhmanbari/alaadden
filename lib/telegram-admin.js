import { createClient } from "@supabase/supabase-js";
import {
  telegramRequest,
  buildBookingMessage,
  buildBookingKeyboard,
  STATUS_LABELS,
} from "./telegram";

const adminId = () => process.env.TELEGRAM_CHAT_ID;

function database() {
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

function today() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Damascus",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const get = (type) =>
    parts.find((p) => p.type === type).value;

  return `${get("year")}-${get("month")}-${get("day")}`;
}

function addDays(date, days) {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

function startOfDay(date) {
  return new Date(
    `${date}T00:00:00+03:00`
  ).toISOString();
}

function button(text, callback_data) {
  return { text, callback_data };
}

const back = [
  button("⬅ العودة إلى القائمة الرئيسية", "admin:menu")
];

async function send(text, keyboard = [back]) {
  return telegramRequest("sendMessage", {
    chat_id: adminId(),
    text,
    reply_markup: {
      inline_keyboard: keyboard,
    },
    protect_content: true,
  });
}

export async function showAdminMenu() {
  return send(
    [
      "👑 علاء الدين | لوحة الإدارة",
      "",
      "مرحباً بك في نظام إدارة الخدمات.",
      "",
      "🚐 عدد فرق العمل: 1",
      "🕐 ساعات العمل: 08:00 - 20:00",
      "",
      "يرجى اختيار القسم المطلوب.",
    ].join("\n"),
    [
      [
        button("📅 حجوزات اليوم", "admin:today:0"),
        button("📆 حجوزات الغد", "admin:tomorrow:0"),
      ],
      [
        button("🟠 الطلبات المعلقة", "admin:pending:0"),
        button("📋 الحجوزات القادمة", "admin:upcoming:0"),
      ],
      [
        button("💰 الإيرادات", "admin:revenue"),
        button("📊 الإحصائيات", "admin:stats"),
      ],
      [
        button("⚙️ إعدادات الموقع", "settings:menu"),
        button("🔄 تحديث القائمة", "admin:menu"),
      ],
    ]
  );
}

export async function handleAdminMessage(message) {
  if (
    !adminId() ||
    message.chat?.type !== "private" ||
    String(message.chat?.id) !== adminId() ||
    String(message.from?.id) !== adminId()
  ) {
    return;
  }

  const command = (message.text || "").trim();

  if (
    /^\/(start|menu|admin|help)(@\w+)?$/.test(command)
  ) {
    await showAdminMenu();
  }
}

async function listBookings(type, page = 0) {
  const supabase = database();
  const day = today();
  const tomorrow = addDays(day, 1);

  const labels = {
    today: "📅 حجوزات اليوم",
    tomorrow: "📆 حجوزات الغد",
    pending: "🟠 الطلبات المعلقة",
    upcoming: "📋 الحجوزات القادمة",
  };

  let query = supabase
    .from("bookings")
    .select(
      "id,name,package_name,appointment_at,status",
      { count: "exact" }
    );

  if (type === "today") {
    query = query
      .gte("appointment_at", startOfDay(day))
      .lt("appointment_at", startOfDay(tomorrow))
      .neq("status", "cancelled");
  }

  if (type === "tomorrow") {
    query = query
      .gte("appointment_at", startOfDay(tomorrow))
      .lt(
        "appointment_at",
        startOfDay(addDays(day, 2))
      )
      .neq("status", "cancelled");
  }

  if (type === "pending") {
    query = query.eq("status", "pending");
  }

  if (type === "upcoming") {
    query = query
      .gte("appointment_at", new Date().toISOString())
      .in("status", [
        "pending",
        "confirmed",
        "on_the_way",
        "in_progress",
      ]);
  }

  const size = 8;

  const { data, error, count } = await query
    .order("appointment_at", { ascending: true })
    .order("id", { ascending: true })
    .range(page * size, page * size + size - 1);

  if (error) throw error;

  const rows = data || [];

  if (!rows.length) {
    return send(
      `${labels[type]}\n\nلا توجد حجوزات في هذه القائمة.`
    );
  }

  const keyboard = rows.map((booking) => {
    const time = new Date(
      booking.appointment_at
    ).toLocaleString("ar-SY", {
      timeZone: "Asia/Damascus",
      calendar: "gregory",
      numberingSystem: "latn",
      month: "numeric",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

    return [
      button(
        `${time} | ${booking.name.slice(0, 35)}`,
        `admin:booking:${booking.id}`
      ),
    ];
  });

  const navigation = [];

  if (page > 0) {
    navigation.push(
      button("السابق", `admin:${type}:${page - 1}`)
    );
  }

  if ((page + 1) * size < count) {
    navigation.push(
      button("التالي", `admin:${type}:${page + 1}`)
    );
  }

  if (navigation.length) keyboard.push(navigation);

  keyboard.push(back);

  return send(
    [
      labels[type],
      "",
      `إجمالي الحجوزات: ${count}`,
      `الصفحة: ${page + 1}`,
      "",
      "اختر الحجز لعرض التفاصيل وإدارة حالته.",
    ].join("\n"),
    keyboard
  );
}

async function openBooking(id) {
  const { data, error } = await database()
    .from("bookings")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !data) {
    return send("تعذّر العثور على الحجز.");
  }

  const keyboard = buildBookingKeyboard(data);

  keyboard.inline_keyboard.push(back);

  return send(
    buildBookingMessage(data),
    keyboard.inline_keyboard
  );
}

async function monthlyBookings() {
  const supabase = database();
  const day = today();
  const month = `${day.slice(0, 7)}-01`;

  const next = new Date(`${month}T00:00:00Z`);
  next.setUTCMonth(next.getUTCMonth() + 1);

  const end = next.toISOString().slice(0, 10);

  const rows = [];
  const size = 500;

  for (let offset = 0; ; offset += size) {
    const { data, error } = await supabase
      .from("bookings")
      .select(
        "id,status,price,currency,package_name,appointment_at"
      )
      .gte("appointment_at", startOfDay(month))
      .lt("appointment_at", startOfDay(end))
      .order("id", { ascending: true })
      .range(offset, offset + size - 1);

    if (error) throw error;

    rows.push(...(data || []));

    if (!data || data.length < size) break;
  }

  return rows;
}

function totals(rows) {
  const result = {};

  for (const booking of rows) {
    const currency = booking.currency || "SYP";

    result[currency] =
      (result[currency] || 0) + Number(booking.price || 0);
  }

  return Object.entries(result)
    .map(([currency, value]) => {
      const amount = new Intl.NumberFormat("en-US", {
        maximumFractionDigits: 2,
      }).format(value);

      return `${amount} ${
        currency === "SYP" ? "ل.س" : currency
      }`;
    })
    .join(" | ") || "0";
}

async function revenue() {
  const rows = (await monthlyBookings())
    .filter((b) => b.status === "completed");

  const day = today();

  const daily = rows.filter(
    (b) =>
      b.appointment_at >= startOfDay(day) &&
      b.appointment_at < startOfDay(addDays(day, 1))
  );

  return send(
    [
      "💰 تقرير الإيرادات",
      "",
      `📅 إيرادات اليوم: ${totals(daily)}`,
      `✅ خدمات اليوم المكتملة: ${daily.length}`,
      "",
      `📆 إيرادات الشهر: ${totals(rows)}`,
      `✅ خدمات الشهر المكتملة: ${rows.length}`,
      "",
      "تُحتسب قيمة الحجوزات المكتملة حسب تاريخ موعد الخدمة.",
      "المبالغ لا تمثل صافي الأرباح.",
    ].join("\n")
  );
}

async function statistics() {
  const rows = await monthlyBookings();

  const counts = {};
  const popularity = {};

  for (const booking of rows) {
    counts[booking.status] =
      (counts[booking.status] || 0) + 1;

    if (booking.status === "completed") {
      popularity[booking.package_name] =
        (popularity[booking.package_name] || 0) + 1;
    }
  }

  const favorite = Object.entries(popularity)
    .sort((a, b) => b[1] - a[1])[0];

  return send(
    [
      "📊 إحصائيات الشهر الحالي",
      "",
      `إجمالي الحجوزات: ${rows.length}`,
      "",
      ...Object.entries(STATUS_LABELS).map(
        ([status, label]) =>
          `${label}: ${counts[status] || 0}`
      ),
      "",
      `🏆 الباقة الأكثر تنفيذاً: ${
        favorite ? favorite[0] : "لا توجد بيانات"
      }`,
    ].join("\n")
  );
}

export async function handleAdminCallback(callback) {
  if (
    !adminId() ||
    String(callback.from?.id) !== adminId() ||
    String(callback.message?.chat?.id) !== adminId() ||
    callback.message?.chat?.type !== "private"
  ) {
    return;
  }

  await telegramRequest("answerCallbackQuery", {
    callback_query_id: callback.id,
  });

  try {
    const [, action, argument] =
      (callback.data || "").split(":");

    if (action === "menu") return await showAdminMenu();
    if (action === "revenue") return await revenue();
    if (action === "stats") return await statistics();

    if (action === "booking") {
      if (/^[0-9a-f-]{36}$/.test(argument || "")) {
        return await openBooking(argument);
      }
    }

    if (
      ["today", "tomorrow", "pending", "upcoming"]
        .includes(action)
    ) {
      const page = Number(argument || 0);

      if (
        Number.isSafeInteger(page) &&
        page >= 0 &&
        page <= 10000
      ) {
        return await listBookings(action, page);
      }
    }

    return await send("الإجراء المطلوب غير صالح.");
  } catch {
    return await send(
      "تعذّر تحميل البيانات. يرجى المحاولة مرة أخرى."
    );
  }
}