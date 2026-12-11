"use client";

import { useState } from "react";

export default function Comparison({ before, after }) {
  const [split, setSplit] = useState(50);

  return (
    <section className="my-14 min-[721px]:my-20">
      <h2 className="mb-6 text-center text-[clamp(26px,3vw,42px)] font-extrabold">
        قبل وبعد
      </h2>
      <div
        className="relative h-[clamp(150px,22vw,280px)] overflow-hidden rounded-[18px] bg-slate-800 focus-within:outline-3 focus-within:outline-brand"
        dir="ltr"
      >
        <img className="absolute inset-0 size-full object-cover" src={after} alt="المقعد بعد التنظيف" />
        <img
          className="absolute inset-0 size-full object-cover"
          src={before}
          alt="المقعد قبل التنظيف"
          style={{ clipPath: `inset(0 0 0 ${split}%)` }}
        />
        <span
          className="absolute inset-y-0 flex items-center border-l-[3px] border-white text-[26px] text-white [text-shadow:0_1px_4px_#000]"
          style={{ left: `${split}%` }}
          aria-hidden="true"
        >
          ↔
        </span>
        <b className="absolute top-3 left-3.5 rounded-full bg-ink px-[18px] py-1 text-white">
          بعد
        </b>
        <b className="absolute top-3 right-3.5 rounded-full bg-ink px-[18px] py-1 text-white">
          قبل
        </b>
        <input
          className="absolute inset-0 size-full cursor-ew-resize opacity-0"
          aria-label="مقارنة المقعد قبل وبعد التنظيف"
          type="range"
          min="0"
          max="100"
          value={split}
          onChange={(event) => setSplit(Number(event.target.value))}
        />
      </div>
    </section>
  );
}
