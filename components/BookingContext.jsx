
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

const DEFAULT_PACKAGE_ID = "complete";
const INITIAL_STEP = 0;

const BookingContext = createContext(null);

export function BookingProvider({ children }) {
  const [selected, select] = useState(DEFAULT_PACKAGE_ID);
  const [step, setStep] = useState(INITIAL_STEP);

  const choosePackage = useCallback((id) => {
    select(id);
    setStep(INITIAL_STEP);
  }, []);

  const value = useMemo(
    () => ({
      selected,
      select,
      step,
      setStep,
      choosePackage,
    }),
    [selected, step, choosePackage]
  );

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);

  if (context === null) {
    throw new Error(
      "useBooking must be used inside BookingProvider"
    );
  }

  return context;
}
