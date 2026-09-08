"use client";

import { useEffect, useState } from "react";

export default function Clock() {
  const [date, setDate] = useState<Date>(() => new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setDate(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const time = date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  const formattedDate = date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="clock-container">
      <time className="clock">{time}</time>

      <div className="date">
        {formattedDate}
      </div>
    </div>
  );
}