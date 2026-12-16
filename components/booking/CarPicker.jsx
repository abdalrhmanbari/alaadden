import { useState } from "react";
import { cars } from "../../app/packages";
import { ChevronDown, PickerMenu, PickerOption } from "./PickerPrimitives";

export default function CarPicker({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const query = value.trim().toLocaleLowerCase();
  const filtered = query
    ? cars.filter((brand) => brand.toLocaleLowerCase().includes(query))
    : cars;

  function handleKeyDown(event) {
    if (event.key === "Escape") {
      setOpen(false);
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((index) =>
        index < 0 ? 0 : Math.min(index + 1, Math.max(filtered.length - 1, 0)),
      );
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((index) => (index < 0 ? 0 : Math.max(index - 1, 0)));
      return;
    }
    if (event.key === "Enter" && open) {
      event.preventDefault();
      if (activeIndex >= 0 && filtered[activeIndex]) {
        onChange(filtered[activeIndex]);
      } else {
        const exactMatch = filtered.find(
          (brand) => brand.toLocaleLowerCase() === query,
        );
        if (exactMatch) onChange(exactMatch);
      }
      setOpen(false);
    }
  }

  return (
    <div
      className={`relative z-10 mt-1.5 min-w-0 [direction:rtl] ${open ? "z-30" : ""}`}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="flex min-h-[54px] w-full items-center gap-2 rounded-[14px] border border-[#a9bed3] bg-linear-to-b from-white to-[#f8fbff] px-3 transition focus-within:border-brand focus-within:shadow-[0_0_0_4px_#0869ce14]">
        <input
className="m-0 min-h-[50px] w-full min-w-0 flex-1 border-0 bg-transparent p-0 text-base font-normal text-ink outline-none placeholder:font-normal placeholder:text-right placeholder:text-[#536981] focus-visible:outline-none"          role="combobox"
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls="booking-car-options"
          aria-activedescendant={
            open && activeIndex >= 0 && filtered[activeIndex]
              ? `booking-car-option-${activeIndex}`
              : undefined
          }
          placeholder="ابحث عن نوع السيارة"
          autoComplete="off"
          maxLength={80}
          required
          value={value}
          onFocus={() => {
            setActiveIndex(-1);
            setOpen(true);
          }}
          onChange={(event) => {
            onChange(event.target.value);
            setActiveIndex(-1);
            setOpen(true);
          }}
          onKeyDown={handleKeyDown}
        />
        <button
          className="grid size-8 shrink-0 place-items-center rounded-[9px] border-0 bg-[#eef6ff] text-[#58718b] transition hover:bg-ice"
          type="button"
          aria-label="عرض أنواع السيارات"
          aria-expanded={open}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => {
            setActiveIndex(-1);
            setOpen((currentOpen) => !currentOpen);
          }}
        >
          <ChevronDown open={open} />
        </button>
      </div>

      {open && (
        <PickerMenu id="booking-car-options">
          {filtered.length > 0 ? (
            filtered.map((brand, index) => (
              <PickerOption
                id={`booking-car-option-${index}`}
                key={brand}
                selected={value === brand}
                active={index === activeIndex}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => {
                  onChange(brand);
                  setOpen(false);
                }}
              >
<span className="font-normal text-[15px]">{brand}</span>                {value === brand && (
                  <span className="grid size-[23px] shrink-0 place-items-center rounded-full bg-brand text-[13px] font-black text-white" aria-hidden="true">
                    ✓
                  </span>
                )}
              </PickerOption>
            ))
          ) : (
            <p className="m-0 px-2.5 py-3.5 text-center text-[13px] text-[#6a8199]">
              لم يتم العثور على نوع سيارة مطابق. يمكنك إدخال نوع سيارتك ومتابعة الحجز.
            </p>
          )}
        </PickerMenu>
      )}
    </div>
  );
}

