"use client";

import { useEffect, useState } from "react";
import { getGreeting } from "@/lib/utils";

export default function Greeting() {
  const [hour, setHour] = useState<number | null>(null);

  useEffect(() => {
    const update = () => {
      setHour(new Date().getHours());
    };

    update();

    const interval = setInterval(update, 60_000);

    return () => clearInterval(interval);
  }, []);

  if (hour === null) {
    return (
      <div className="greeting">
        Welcome back
      </div>
    );
  }

  return (
    <div className="greeting">
      {getGreeting(hour)}
    </div>
  );
}