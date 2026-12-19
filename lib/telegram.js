export const STATUS_LABELS = {
  pending: "🟠 بانتظار التأكيد",
  confirmed: "🔵 تم تأكيد الحجز",
  on_the_way: "🚐 فريق العمل في الطريق",
  in_progress: "🫧 جارٍ تنفيذ الخدمة",
  completed: "🟢 تم إكمال الخدمة",
  cancelled: "🔴 تم إلغاء الحجز",
};

export const TRANSITIONS = {
  pending: ["confirmed", "cancelled"],
  confirmed: ["on_the_way", "cancelled"],
  on_the_way: ["in_progress", "cancelled"],
  in_progress: ["completed"],
  completed: [],
  cancelled: [],
};

const ACTION_LABELS = {
  confirmed: "✅ تأكيد الحجز",
  cancelled: "❌ إلغاء الحجز",
  on_the_way: "🚐 فريق العمل في الطريق",
  in_progress: "🫧 بدء تنفيذ الخدمة",
  completed: "✔️ إكمال الخدمة",
};

export function buildBookingMessage(booking) {
  const appointment = new Date(booking.appointment_at);

  const date = appointment.toLocaleDateString("ar-SY", {
    timeZone: "Asia/Damascus",
    calendar: "gregory",
    numberingSystem: "latn",
  });

  const time = appointment.toLocaleTimeString("ar-SY", {
    timeZone: "Asia/Damascus",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    numberingSystem: "latn",
  });

  const expectedEnd = booking.duration_minutes
    ? new Date(
        appointment.getTime() +
        booking.duration_minutes * 60000
      ).toLocaleString("ar-SY", {
        timeZone: "Asia/Damascus",
        calendar: "gregory",
        numberingSystem: "latn",
        month: "numeric",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      })
    : "غير محدد";

  const currency =
    booking.currency === "SYP" ? "ل.س" : booking.currency;

  return [
    "🔔 حجز | علاء الدين Car Wash",
    "",
    `🔖 رقم الحجز: ${booking.id.slice(0, 8)}`,
    `👤 الزبون: ${booking.name}`,
    `📱 رقم الهاتف: ${booking.phone}`,
    `🚘 السيارة: ${booking.car}`,
    `📦 الباقة: ${booking.package_name}`,
    `💰 السعر: ${booking.price} ${currency}`,
    "",
    `📅 التاريخ: ${date}`,
    `⏰ الساعة: ${time}`,
    `⏳ مدة الخدمة: ${booking.duration_label || "غير محددة"}`,
    `🏁 موعد الانتهاء المتوقع: ${expectedEnd}`,
    `📍 الموقع: ${booking.location}`,
    "",
    `الحالة: ${STATUS_LABELS[booking.status] || booking.status}`,
  ].join("\n");
}

const CUSTOMER_MESSAGES = {
  pending: "تم استلام طلب حجزك، وسنبلغك عند تأكيد الموعد.",
  confirmed: "تم تأكيد حجزك بنجاح. بانتظار خدمتك في الموعد المحدد.",
  on_the_way: "فريق العمل في طريقه إليك الآن.",
  in_progress: "بدأ فريقنا بتنفيذ الخدمة.",
  completed: "تم إكمال الخدمة. شكراً لثقتك بنا!",
  cancelled: "نعتذر منك، تم إلغاء حجزك. يمكنك التواصل معنا لتحديد موعد جديد.",
};

export function buildCustomerMessage(booking) {
  const appointment = new Date(booking.appointment_at);
  const date = appointment.toLocaleDateString("ar-SY", {
    timeZone: "Asia/Damascus", calendar: "gregory", numberingSystem: "latn",
  });
  const time = appointment.toLocaleTimeString("ar-SY", {
    timeZone: "Asia/Damascus", hour: "2-digit", minute: "2-digit",
    hour12: true, numberingSystem: "latn",
  });
  const currency = booking.currency === "SYP" ? "ل.س" : booking.currency;
  return [
    "علاء الدين Car Wash 🚘",
    `أهلاً ${booking.name} 🌹`,
    "",
    CUSTOMER_MESSAGES[booking.status] || "تم تحديث حالة حجزك.",
    "",
    `رقم الحجز: ${booking.id.slice(0, 8)}`,
    `السيارة: ${booking.car}`,
    `الباقة: ${booking.package_name}`,
    `السعر: ${booking.price} ${currency}`,
    `التاريخ: ${date}`,
    `الموعد: ${time}`,
    "",
    "شكراً لاختيارك علاء الدين Car Wash ❤️",
  ].join("\n");
}

export function buildBookingKeyboard(booking) {
  const keyboard = [];

  const actions = TRANSITIONS[booking.status] || [];

  if (actions.length) {
    keyboard.push(
      actions.map((status) => ({
        text: ACTION_LABELS[status],
        callback_data: `b:${booking.id}:${status}`,
      }))
    );
  }

  if (booking.map_url) {
    keyboard.push([
      {
        text: "📍 فتح موقع الزبون",
        url: booking.map_url,
      },
    ]);
  }

  let phone = String(booking.phone || "").replace(/\D/g, "");

  if (phone.startsWith("00")) {
    phone = phone.slice(2);
  } else if (phone.startsWith("09")) {
    phone = "963" + phone.slice(1);
  }

  if (/^[1-9]\d{7,14}$/.test(phone)) {
    keyboard.push([
      {
        text: "📲 إبلاغ العميل عبر واتساب",
        url: `https://wa.me/${phone}?text=${encodeURIComponent(buildCustomerMessage(booking))}`,
      },
    ]);
    keyboard.push([
      {
        text: "💬 التواصل عبر واتساب",
        url: `https://wa.me/${phone}`,
      },
    ]);
  }

  keyboard.push([
    {
      text: "⚙️ لوحة الإدارة",
      callback_data: "admin:menu",
    },
  ]);

  return { inline_keyboard: keyboard };
}

export async function telegramRequest(method, body) {
  const token = process.env.TELEGRAM_BOT_TOKEN;

  if (!token) return null;

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${token}/${method}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(8000),
      }
    );

    const result = await response.json();

    if (!response.ok || !result.ok) {
      console.error("Telegram API failed:", method);
      return null;
    }

    return result;
  } catch {
    console.error("Telegram request failed:", method);
    return null;
  }
}

export async function sendBookingNotification(booking) {
  const chatIds = [...new Set([
    process.env.TELEGRAM_CHAT_ID,
    "9166669359",
  ].filter(Boolean))];

  if (!chatIds.length) return false;

  const results = await Promise.all(
    chatIds.map((chatId) =>
      telegramRequest("sendMessage", {
        chat_id: chatId,
        text: buildBookingMessage(booking),
        reply_markup: buildBookingKeyboard(booking),
        protect_content: true,
      })
    )
  );

  return results.some((result) => Boolean(result?.ok));
}