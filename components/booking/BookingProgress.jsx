import { labels } from "./constants";

export default function BookingProgress({ step }) {
  return (
          <ol className="relative mb-8 grid grid-cols-3 gap-1 before:absolute before:inset-x-[16.66%] before:top-5 before:border-t-2 before:border-line before:content-['']">
            {labels.map((label, index) => {
              const active = step === index;
              return (
                <li
                  className={`relative text-center ${active ? "text-brand" : "text-[#425b75]"}`}
                  key={label}
                  aria-current={active ? "step" : undefined}
                >
                  <span
                    className={`mx-auto mb-1.5 grid size-[42px] place-items-center rounded-full border-2 text-sm ${
                      active
                        ? "border-brand bg-brand text-white"
                        : "border-line bg-[#f5f9fe]"
                    }`}
                    aria-hidden="true"
                  >
                    {index + 1}
                  </span>
                  <strong className="text-[clamp(12px,1.65vw,18px)]">
                    {label}
                  </strong>
                </li>
              );
            })}
          </ol>
  );
}
