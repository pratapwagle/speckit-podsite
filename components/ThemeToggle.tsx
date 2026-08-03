"use client";

import { useEffect, useId, useState } from "react";
import {
  THEME_LABELS,
  THEME_PREFERENCES,
  applyThemeToDocument,
  getStoredPreference,
  setStoredPreference,
  subscribeToSystemAppearance,
  type ThemePreference,
} from "@/lib/theme";

export function ThemeToggle() {
  const groupId = useId();
  const [preference, setPreference] = useState<ThemePreference>("system");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = getStoredPreference();
    setPreference(stored);
    applyThemeToDocument(stored);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready || preference !== "system") {
      return;
    }

    return subscribeToSystemAppearance(() => {
      applyThemeToDocument("system");
    });
  }, [preference, ready]);

  function selectPreference(next: ThemePreference) {
    setPreference(next);
    setStoredPreference(next);
    applyThemeToDocument(next);
  }

  return (
    <div
      className="inline-flex max-w-full flex-col gap-1 sm:items-end"
      data-ready={ready ? "true" : "false"}
    >
      <span id={`${groupId}-label`} className="sr-only">
        Color theme
      </span>
      <div
        role="radiogroup"
        aria-labelledby={`${groupId}-label`}
        className="inline-flex rounded-full border border-edge-strong bg-panel/80 p-0.5 shadow-sm backdrop-blur-sm"
      >
        {THEME_PREFERENCES.map((value) => {
          const selected = preference === value;
          return (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => selectPreference(value)}
              onKeyDown={(event) => {
                if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") {
                  return;
                }
                event.preventDefault();
                const index = THEME_PREFERENCES.indexOf(value);
                const delta = event.key === "ArrowRight" ? 1 : -1;
                const next =
                  THEME_PREFERENCES[
                    (index + delta + THEME_PREFERENCES.length) %
                      THEME_PREFERENCES.length
                  ];
                selectPreference(next);
              }}
              className={`rounded-full px-2.5 py-1.5 text-xs font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-3 ${
                selected
                  ? "bg-accent text-on-accent shadow-sm"
                  : "text-muted hover:bg-chip hover:text-fg"
              }`}
            >
              {THEME_LABELS[value]}
            </button>
          );
        })}
      </div>
    </div>
  );
}
