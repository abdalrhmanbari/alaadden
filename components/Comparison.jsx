"use client";
import { useState } from "react";
export default function Comparison({ before, after }) {
  const [split, setSplit] = useState(50);
  return (
    <section>
      <h2>قبل وبعد</h2>
      <div className="compare" dir="ltr">
        <img src={after} alt="المقعد بعد التنظيف" />
        <img
          src={before}
          alt="المقعد قبل التنظيف"
          style={{ clipPath: "inset(0 0 0 " + split + "%)" }}
        />
        <span className="handle" style={{ left: split + "%" }}>
          ↔
        </span>
        <b>بعد</b>
        <b>قبل</b>
        <input
          aria-label="مقارنة المقعد قبل وبعد التنظيف"
          type="range"
          min="0"
          max="100"
          value={split}
          onChange={(e) => setSplit(Number(e.target.value))}
        />
      </div>
    </section>
  );
}
