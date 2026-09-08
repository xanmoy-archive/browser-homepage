"use client";

import GlassCard from "@/components/ui/GlassCard";

interface WeatherWidgetProps {
  temperature?: number;
  location?: string;
}

export default function WeatherWidget({
  temperature = 28,
  location = "Kolkata",
}: WeatherWidgetProps) {
  return (
    <GlassCard className="weather-widget">
      <div className="weather-icon">
        ☀️
      </div>

      <div className="weather-info">
        <div className="weather-temperature">
          {temperature}°
        </div>

        <div className="weather-location">
          {location}
        </div>
      </div>
    </GlassCard>
  );
}