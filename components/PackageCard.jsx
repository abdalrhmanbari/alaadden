export default function PackageCard({ plan: p, onSelect }) {
  return (
    <article
      key={p.id}
      className={"card " + (p.id === "complete" ? "featured" : "")}
    >
      {p.id === "complete" && <small>★ الأكثر طلباً</small>}
      <img src={"/img/" + (p.image || p.id) + ".webp"} alt={p.name} />
      <div className="inside">
        <h3>{p.name}</h3>
        {p.example && <p className="package-example">باقة توضيحية</p>}
        <div className="price">
          <strong dir="ltr">${p.price}</strong> {p.old && <del dir="ltr">${p.old}</del>}
        </div>
        <ul>
          {p.services.slice(0, 2).map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <details>
          <summary>عرض كل الخدمات</summary>
          <ul>
            {p.services.slice(2).map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </details>
        {!p.example && (
        <a
          className={"btn " + (p.id === "complete" ? "" : "outline")}
          href="#booking"
          onClick={() => {
            onSelect(p.id);
          }}
        >
          حجز الخدمة
        </a>
        )}
      </div>
    </article>
  );
}
