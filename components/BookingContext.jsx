"use client";

import { createContext, useCallback, useContext, useState } from "react";

const BookingContext = createContext(null);

export function BookingProvider({ children }) {
  const [selected, select] = useState("complete");
  const [step, setStep] = useState(0);

  const choosePackage = useCallback((id) => {
    select(id);
    setStep(0);
  }, []);

  return (
    <BookingContext.Provider
      value={{ selected, select, step, setStep, choosePackage }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error("useBooking must be used inside BookingProvider");
  }
  return context;
}
