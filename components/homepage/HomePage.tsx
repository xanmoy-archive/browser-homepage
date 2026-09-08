"use client";

import Clock from "./Clock";
import Greeting from "./Greeting";
import SearchBar from "./SearchBar";
import QuickLinks from "./QuickLinks";
import WeatherWidget from "./WeatherWidget";
import SettingsButton from "./SettingsButton";

import { useLocalStorage } from "@/hooks/useLocalStorage";

import {
  defaultSettings,
  HomepageSettings,
} from "@/types/homepage";

export default function HomePage() {
  const [settings, setSettings] =
    useLocalStorage<HomepageSettings>(
      "homepage-settings",
      defaultSettings
    );

  function toggleDarkMode() {
    setSettings({
      ...settings,
      darkMode: !settings.darkMode,
    });
  }

  return (
    <main
      className={`homepage ${
        settings.darkMode
          ? "theme-dark"
          : "theme-light"
      }`}
    >
      {/* Background */}
      <div className="background" aria-hidden="true">
        <div className="background-gradient" />
        <div className="background-grid" />

        <div className="background-orb orb-one" />
        <div className="background-orb orb-two" />
        <div className="background-orb orb-three" />

        <div className="background-noise" />
      </div>

      {/* Header */}
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark">
            <span>N</span>
          </div>

          <div className="brand-info">
            <span className="brand-name">
              NewTab
            </span>

            <span className="brand-status">
              Your personal space
            </span>
          </div>
        </div>

        <div className="topbar-actions">
          <button
            type="button"
            className="theme-button"
            onClick={toggleDarkMode}
            aria-label={
              settings.darkMode
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
            title={
              settings.darkMode
                ? "Light mode"
                : "Dark mode"
            }
          >
            {settings.darkMode ? (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="4"
                />
                <path d="M12 2v2" />
                <path d="M12 20v2" />
                <path d="m4.93 4.93 1.41 1.41" />
                <path d="m17.66 17.66 1.41 1.41" />
                <path d="M2 12h2" />
                <path d="M20 12h2" />
                <path d="m6.34 17.66-1.41 1.41" />
                <path d="m19.07 4.93-1.41 1.41" />
              </svg>
            ) : (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
              </svg>
            )}
          </button>

          <SettingsButton />
        </div>
      </header>

      {/* Main */}
      <section className="hero">
        <div className="hero-content">
          {/* Greeting */}
          {settings.showGreeting && (
            <div className="greeting-wrapper">
              <Greeting />
            </div>
          )}

          {/* Clock */}
          {settings.showClock && (
            <Clock />
          )}

          {/* Search */}
          <div className="search-section">
            <SearchBar
              searchEngine={
                settings.searchEngine
              }
            />

            <div className="search-hint">
              <span>
                Press
              </span>

              <kbd>/</kbd>

              <span>
                to search
              </span>
            </div>
          </div>

          {/* Shortcuts */}
          {settings.showQuickLinks && (
            <div className="shortcuts-section">
              <div className="section-label">
                <span>Shortcuts</span>
              </div>

              <QuickLinks />
            </div>
          )}
        </div>
      </section>

      {/* Weather */}
      {settings.showWeather && (
        <div className="weather-position">
          <WeatherWidget />
        </div>
      )}

      {/* Bottom bar */}
      <footer className="footer">
        <div className="footer-left">
          <span className="footer-dot" />
          <span>
            NewTab
          </span>
        </div>

        <div className="footer-center">
          <span>
            Your browser. Your space.
          </span>
        </div>

        <div className="footer-right">
          <span>
            {settings.searchEngine}
          </span>
        </div>
      </footer>
    </main>
  );
}