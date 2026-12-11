export default function LocationChoiceIcon({ manual = false }) {
  return (
    <span className="grid size-[43px] shrink-0 place-items-center rounded-xl bg-[#eaf5ff] text-brand" aria-hidden="true">
      {manual ? (
        <svg className="size-[23px]" viewBox="0 0 24 24" fill="none">
          <path d="M12 20s7-4.2 7-10a7 7 0 1 0-14 0c0 5.8 7 10 7 10Z" stroke="currentColor" strokeWidth="1.8" />
          <path d="M9 10h6M12 7v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      ) : (
        <svg className="size-[23px]" viewBox="0 0 24 24" fill="none">
          <path d="M19 10.2c0 5.1-7 11-7 11s-7-5.9-7-11a7 7 0 1 1 14 0Z" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="12" cy="10" r="2.3" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      )}
    </span>
  );
}

