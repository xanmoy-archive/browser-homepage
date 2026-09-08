"use client";

import {
  FormEvent,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  getNavigationUrl,
} from "@/lib/search";

import type {
  SearchEngine,
} from "@/types/homepage";

interface SearchBarProps {
  searchEngine: SearchEngine;
}

export default function SearchBar({
  searchEngine,
}: SearchBarProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleKeyboardShortcut(
      event: KeyboardEvent
    ) {
      if (
        event.key === "/" &&
        document.activeElement?.tagName !== "INPUT"
      ) {
        event.preventDefault();
        inputRef.current?.focus();
      }

      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        inputRef.current?.focus();
      }
    }

    window.addEventListener(
      "keydown",
      handleKeyboardShortcut
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyboardShortcut
      );
    };
  }, []);

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (!query.trim()) {
      inputRef.current?.focus();
      return;
    }

    const destination = getNavigationUrl(
      query,
      searchEngine
    );

    window.location.href = destination;
  }

  return (
    <form
      className="search-wrapper"
      onSubmit={handleSubmit}
    >
      <div className="search-bar">
        <div className="search-icon">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-4-4" />
          </svg>
        </div>

        <input
          ref={inputRef}
          id="search"
          type="text"
          value={query}
          onChange={(event) =>
            setQuery(event.target.value)
          }
          placeholder="Search or enter address"
          autoComplete="off"
          spellCheck={false}
        />

        {!query && (
          <kbd className="search-shortcut">
            /
          </kbd>
        )}

        {query && (
          <button
            type="button"
            className="search-clear"
            onClick={() => {
              setQuery("");
              inputRef.current?.focus();
            }}
            aria-label="Clear search"
          >
            ×
          </button>
        )}
      </div>
    </form>
  );
}