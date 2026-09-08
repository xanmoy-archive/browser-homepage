export interface QuickLink {
  id: string;
  name: string;
  url: string;
  icon?: string;
}

export interface HomepageSettings {
  showClock: boolean;
  showGreeting: boolean;
  showWeather: boolean;
  showQuickLinks: boolean;
  darkMode: boolean;
  searchEngine: SearchEngine;
}

export type SearchEngine =
  | "google"
  | "bing"
  | "duckduckgo"
  | "brave";

export const defaultSettings: HomepageSettings = {
  showClock: true,
  showGreeting: true,
  showWeather: false,
  showQuickLinks: true,
  darkMode: true,
  searchEngine: "google",
};