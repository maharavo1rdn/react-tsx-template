import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useLayoutEffect,
  useState,
  type ReactNode,
} from "react";
import { type Theme, appConfig } from "@config/app";

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
  resetTheme: () => void;
  isSystemTheme: boolean;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function getStoredTheme(): Theme | null {
  try {
    const stored = localStorage.getItem(appConfig.themeStorageKey);
    return stored === "light" || stored === "dark" ? stored : null;
  } catch {
    return null;
  }
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;

  const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  themeColor?.setAttribute("content", theme === "dark" ? "#0d1117" : "#fbfaf7");
}

interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setThemeState] = useState<Theme>(
    () => getStoredTheme() ?? "light"
  );
  const [hasManualChoice, setHasManualChoice] = useState<boolean>(
    () => getStoredTheme() !== null
  );

  useLayoutEffect(() => {
    applyTheme(theme);
    if (hasManualChoice) {
      try {
        localStorage.setItem(appConfig.themeStorageKey, theme);
      } catch {
      }
    }
  }, [theme, hasManualChoice]);
  const setTheme = useCallback((next: Theme) => {
    setHasManualChoice(true);
    setThemeState(next);
  }, []);

  const toggleTheme = useCallback(() => {
    setHasManualChoice(true);
    setThemeState((current) => (current === "dark" ? "light" : "dark"));
  }, []);

  const resetTheme = useCallback(() => {
    try {
      localStorage.removeItem(appConfig.themeStorageKey);
    } catch {
    }
    setHasManualChoice(false);
    setThemeState("light");
  }, []);

  const value = useMemo(
    () => ({ theme, toggleTheme, setTheme, resetTheme, isSystemTheme: !hasManualChoice }),
    [theme, toggleTheme, setTheme, resetTheme, hasManualChoice]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme doit être utilisé dans <ThemeProvider>.");
  }
  return context;
}
