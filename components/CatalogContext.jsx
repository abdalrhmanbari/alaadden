"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { packages as originalPackages } from "../app/packages";

const CatalogContext = createContext(null);

export function CatalogProvider({ children, initialCatalog = null }) {
  const [catalog, setCatalog] = useState(initialCatalog);

  useEffect(() => {
    let active = true;
    let controller;

    async function load() {
      controller?.abort();
      const request = new AbortController();
      controller = request;

      try {
        const response = await fetch("/api/catalog", {
          cache: "no-store",
          signal: request.signal,
        });

        const data = await response.json();

        if (!response.ok || !Array.isArray(data.prices)) {
          throw new Error("Catalog unavailable");
        }

        const pricesOld = new Map(data.prices.map(p => [p.package_id, p.old_price]));
        const prices = new Map(
          data.prices.map((p) => [
            p.package_id,
            Number(p.price),
          ])
        );

        const packages = originalPackages.map((plan) => {
          const price = prices.get(plan.id);

          if (!Number.isFinite(price) || price <= 0) {
            throw new Error("Invalid price");
          }

          return {
            ...plan,
            price,
            old: (() => { const old = Number(pricesOld.get(plan.id)); return Number.isFinite(old) && old > price ? old : undefined; })(),
          };
        });

        if (active && !request.signal.aborted) {
          setCatalog({
            packages,
            settings: data.settings,
            error: false,
          });
        }
      } catch {
        if (active && !request.signal.aborted) {
          setCatalog({ error: true });
        }
      }
    }

    load();

    const timer = window.setInterval(load, 15000);
    window.addEventListener("focus", load);

    return () => {
      active = false;
      controller?.abort();
      window.clearInterval(timer);
      window.removeEventListener("focus", load);
    };
  }, []);

  return (
    <CatalogContext.Provider value={catalog}>
      {children}
    </CatalogContext.Provider>
  );
}

export function useCatalog() {
  return useContext(CatalogContext);
}

export function CatalogGate({ children, booking = false }) {
  const catalog = useCatalog();

  if (!catalog || catalog.error) {
    return (
      <section
        id={booking ? "booking" : "packages"}
        className="my-12 rounded-xl border border-line bg-white p-6 text-center"
        role="status"
      >
        {catalog?.error
          ? "تعذّر تحميل بيانات الخدمات. ستتم إعادة المحاولة تلقائياً."
          : "جارٍ تحميل بيانات الخدمات..."}
      </section>
    );
  }

  if (
    booking &&
    (
      !catalog.settings.booking_enabled ||
      catalog.settings.vacation_mode
    )
  ) {
    return (
      <section
        id="booking"
        className="my-14 rounded-[22px] border border-line bg-white p-8 text-center"
      >
        <h2 className="mb-3 text-2xl font-extrabold text-brand">
          استقبال الحجوزات متوقف مؤقتاً
        </h2>
        <p className="text-slate-600">
          {catalog.settings.vacation_mode
            ? "نحن في عطلة حالياً، ونتطلع إلى خدمتكم قريباً."
            : "سيتم استئناف استقبال طلبات الحجز قريباً."}
        </p>
      </section>
    );
  }

  return children;
}
