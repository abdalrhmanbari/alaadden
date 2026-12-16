import { inputClass, labelClass } from "./constants";
import ServicePicker from "./ServicePicker";
import CarPicker from "./CarPicker";

export default function BookingCustomerFields({ fields, bind, selected, select, setField }) {
  return (
              <div className="grid grid-cols-1 gap-[clamp(10px,2.5vw,32px)] sm:grid-cols-2">
                <label className={labelClass}>
                  الاسم
                  <input
                    className={inputClass}
                    autoComplete="name"
                    placeholder="الاسم الكامل"
                    required
                    maxLength={100}
                    {...bind("name")}
                  />
                </label>

                <label className={labelClass}>
                  رقم رقم الهاتف
                  <input
                    className={inputClass}
                    type="tel"
                    dir="ltr"
                    autoComplete="tel"
                    placeholder="أدخل رقم رقم الهاتف"
                    required
                    maxLength={24}
                    {...bind("phone")}
                  />
                </label>

                <label className={labelClass}>
                  الباقة
                  <ServicePicker value={selected} onChange={select} />
                </label>

                <label className={labelClass}>
                  نوع السيارة
                  <CarPicker
                    value={fields.car}
                    onChange={(value) => setField("car", value)}
                  />
                </label>
              </div>
  );
}
