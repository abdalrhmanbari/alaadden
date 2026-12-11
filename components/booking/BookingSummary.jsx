export default function BookingSummary({ summary, fields }) {
  return (
              <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {summary.map(([key, value]) => (
                  <div className="rounded-xl bg-[#f4f9fe] p-[15px]" key={key}>
                    <dt className="text-[13px] text-[#506983]">{key}</dt>
                    <dd className="my-1.5 break-words font-bold">
                      {key === "الموقع" &&
                      fields.locationMode === "current" &&
                      Number.isFinite(fields.latitude) &&
                      Number.isFinite(fields.longitude) ? (
                        <>
                          {value}{" · "}
                          <a
                            className="font-extrabold text-brand underline underline-offset-4"
                            href={`https://www.google.com/maps?q=${fields.latitude},${fields.longitude}`}
                            target="_blank"
                            rel="noreferrer"
                          >
                            عرض الموقع على الخريطة
                          </a>
                        </>
                      ) : (
                        value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
  );
}
