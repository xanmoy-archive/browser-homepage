"use client";

import { useEffect, useState } from "react";

type Initializer<T> = T | (() => T);

export function useLocalStorage<T>(key: string, initialValue: Initializer<T>) {
  const [value, setValue] = useState<T>(() => {
    if (typeof window === "undefined") {
      return typeof initialValue === "function" ? (initialValue as () => T)() : initialValue;
    }

    try {
      const stored = localStorage.getItem(key);
      if (stored !== null) return JSON.parse(stored) as T;
      return typeof initialValue === "function" ? (initialValue as () => T)() : initialValue;
    } catch (error) {
      console.error(`Failed to read localStorage key "${key}"`, error);
      return typeof initialValue === "function" ? (initialValue as () => T)() : initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Failed to write localStorage key "${key}"`, error);
    }
  }, [key, value]);

  return [value, setValue] as const;
}