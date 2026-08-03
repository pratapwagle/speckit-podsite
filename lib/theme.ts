export type ThemePreference = "system" | "light" | "dark";
export type ResolvedAppearance = "light" | "dark";

export const THEME_STORAGE_KEY = "podsite-theme-preference";

export const THEME_PREFERENCES: ThemePreference[] = [
  "system",
  "light",
  "dark",
];

export const THEME_LABELS: Record<ThemePreference, string> = {
  system: "System",
  light: "Light",
  dark: "Dark",
};

export function isThemePreference(value: unknown): value is ThemePreference {
  return value === "system" || value === "light" || value === "dark";
}

export function getStoredPreference(): ThemePreference {
  if (typeof window === "undefined") {
    return "system";
  }

  try {
    const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (isThemePreference(raw)) {
      return raw;
    }
  } catch {
    // private mode / blocked storage
  }

  return "system";
}

export function setStoredPreference(preference: ThemePreference): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, preference);
  } catch {
    // ignore quota / private mode errors
  }
}

export function getSystemAppearance(): ResolvedAppearance {
  if (typeof window === "undefined") {
    return "light";
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function resolveAppearance(
  preference: ThemePreference,
): ResolvedAppearance {
  if (preference === "light" || preference === "dark") {
    return preference;
  }
  return getSystemAppearance();
}

export function applyThemeToDocument(preference: ThemePreference): ResolvedAppearance {
  const appearance = resolveAppearance(preference);

  if (typeof document === "undefined") {
    return appearance;
  }

  const root = document.documentElement;
  root.setAttribute("data-theme", appearance);
  root.setAttribute("data-theme-preference", preference);
  root.style.colorScheme = appearance;

  return appearance;
}

export function subscribeToSystemAppearance(
  onChange: (appearance: ResolvedAppearance) => void,
): () => void {
  if (typeof window === "undefined") {
    return () => undefined;
  }

  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const handler = () => {
    onChange(media.matches ? "dark" : "light");
  };

  media.addEventListener("change", handler);
  return () => media.removeEventListener("change", handler);
}

/** Inline bootstrap source (no module imports) for FOUC prevention. */
export const THEME_BOOTSTRAP_SCRIPT = `(function(){try{var k=${JSON.stringify(THEME_STORAGE_KEY)};var p=localStorage.getItem(k);if(p!=="light"&&p!=="dark"&&p!=="system"){p="system";}var d=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";var a=p==="light"||p==="dark"?p:d;var r=document.documentElement;r.setAttribute("data-theme",a);r.setAttribute("data-theme-preference",p);r.style.colorScheme=a;}catch(e){document.documentElement.setAttribute("data-theme","light");document.documentElement.setAttribute("data-theme-preference","system");}})();`;
