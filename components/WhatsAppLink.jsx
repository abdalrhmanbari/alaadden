const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim();
const url = /^[1-9][0-9]{6,14}$/.test(number ?? "")
  ? `https://wa.me/${number}`
  : null;

export default function WhatsAppLink({ floating = false, fallback = null }) {
  if (!url) return fallback;

  return (
    <a
      className={floating ? "whatsapp-floating" : "hero-contact link"}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل معنا عبر واتساب (يفتح في تبويب جديد)"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20.5 11.6a8.6 8.6 0 0 1-12.6 7.6L3.5 20.5l1.3-4.3A8.6 8.6 0 1 1 20.5 11.6Z" />
        <path d="M9 8.3 7.8 9.5c0 3 3.8 6.7 6.7 6.7l1.2-1.2-2-1.6-1 .9a6 6 0 0 1-3-3l.9-1Z" />
      </svg>
      {!floating && "تواصل معنا"}
    </a>
  );
}
