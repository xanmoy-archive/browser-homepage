"use client";

import { useEffect, useState } from "react";

export function useClock() {
  const [date, setDate] = useState<Date>(() => new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setDate(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return date;
}