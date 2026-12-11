export function ChevronDown({ open = false }) {
  return (
    <svg
      className={`size-5 shrink-0 text-[#58718b] transition-transform duration-150 ${open ? "rotate-180" : ""}`}
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="m5 7.5 5 5 5-5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PickerMenu({ children, id }) {
  return (
    <div
      id={id}
      className="absolute inset-x-0 top-full z-30 mt-2 max-h-[min(280px,45vh)] overflow-y-auto overscroll-contain rounded-[15px] border border-[#c9deef] bg-white p-2 shadow-[0_14px_34px_#123e6a20] [scrollbar-color:#b7cde1_transparent] [scrollbar-width:thin]"
      role="listbox"
    >
      {children}
    </div>
  );
}

export function PickerOption({ children, selected, active = false, onClick, onMouseDown, id }) {
  return (
    <button
      id={id}
      type="button"
      role="option"
      aria-selected={selected}
      data-active={active}
      className="flex min-h-[46px] w-full items-center justify-between gap-3 rounded-[10px] border-0 bg-transparent px-3 py-2.5 text-right text-ink transition-colors hover:bg-ice hover:text-brand focus-visible:bg-ice focus-visible:text-brand aria-selected:bg-ice aria-selected:text-brand data-[active=true]:bg-ice data-[active=true]:text-brand"
      onClick={onClick}
      onMouseDown={onMouseDown}
    >
      {children}
    </button>
  );
}

