
import { useState } from "react";
import { useCatalog } from "../CatalogContext";
import { ChevronDown, PickerMenu, PickerOption } from "./PickerPrimitives";

export default function ServicePicker({ value, onChange }) {
  const { packages } = useCatalog();
  const [open, setOpen] = useState(false);
  const options = packages.filter((item) => !item.example);
  const current = options.find((item) => item.id === value);

  return (
    <div
      className={`relative z-10 mt-1.5 min-w-0 [direction:rtl] ${open ? "z-30" : ""}`}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
     <button
  type="button"
  className="flex min-h-[54px] w-full items-center justify-between gap-2.5 rounded-[14px] border border-[#a9bed3] bg-linear-to-b from-white to-[#f8fbff] px-3.5 py-2.5 text-right text-base  font-normal text-ink transition hover:border-brand hover:shadow-[0_0_0_4px_#0869ce14] focus-visible:border-brand focus-visible:shadow-[0_0_0_4px_#0869ce14]"        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls="booking-service-options"
        onClick={() => setOpen((currentOpen) => !currentOpen)}
      >
        <span className="min-w-0 truncate font-normal">
          {current ? `${current.name} · ${current.durationLabel || ""}` : "اختر الخدمة"}
        </span>

        <ChevronDown open={open} />
      </button>

      {open && (
        <PickerMenu id="booking-service-options">
          {options.map((item) => (
            <PickerOption
              key={item.id}
              selected={value === item.id}
              onClick={() => {
                onChange(item.id);
                setOpen(false);
              }}
            >
              <span className="flex min-w-0 flex-col gap-0.5">
                <span className="text-[15px] font-normal">
                  {item.name}
                </span>

                {item.durationLabel && (
  <small className="text-xs font-bold text-brand">
    المدة: {item.durationLabel}
  </small>
)}
                {item.services?.length > 0 && (
                  <small className="max-w-full truncate text-[11px] font-medium text-[#6a8199]">
                    {item.services.slice(0, 2).join(" · ")}
                  </small>
                )}
              </span>

              {value === item.id && (
                <span
                  className="grid size-[23px] shrink-0 place-items-center rounded-full bg-brand text-[13px] font-black text-white"
                  aria-hidden="true"
                >
                  ✓
                </span>
              )}
            </PickerOption>
          ))}
        </PickerMenu>
      )}
    </div>
  );
}
