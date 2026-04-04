import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { applyTheme } from "./apply-theme";
import {
  BASE_COLORS,
  DEFAULT_THEME,
  PRIMARY_COLORS,
  RADIUS_OPTIONS,
  type BaseColorName,
  type PrimaryColorName,
  type RadiusValue,
  type ThemeConfig,
  type ThemeMode,
} from "./theme-data";

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

interface ThemeContextValue {
  config: ThemeConfig;
  setBaseColor: (name: BaseColorName) => void;
  setPrimaryColor: (name: PrimaryColorName) => void;
  setRadius: (value: RadiusValue) => void;
  setMode: (mode: ThemeMode) => void;
  toggleMode: () => void;
  resetTheme: () => void;
  options: {
    baseColors: typeof BASE_COLORS;
    primaryColors: typeof PRIMARY_COLORS;
    radiusValues: typeof RADIUS_OPTIONS;
  };
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

// ---------------------------------------------------------------------------
// Provider
// ---------------------------------------------------------------------------

interface ThemeProviderProps {
  children: ReactNode;
  defaultTheme?: Partial<ThemeConfig>;
  storageKey?: string | false;
}

function readStorage(key: string): Partial<ThemeConfig> | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as Partial<ThemeConfig>) : null;
  } catch {
    return null;
  }
}

export function ThemeProvider({
  children,
  defaultTheme,
  storageKey = "ds-theme",
}: ThemeProviderProps) {
  const resolvedDefault: ThemeConfig = { ...DEFAULT_THEME, ...defaultTheme };

  const [config, setConfig] = useState<ThemeConfig>(() => {
    if (storageKey === false) return resolvedDefault;
    const stored = readStorage(storageKey);
    return stored ? { ...resolvedDefault, ...stored } : resolvedDefault;
  });

  // Apply theme on every config change
  useEffect(() => {
    applyTheme(config);
  }, [config]);

  // Persist to localStorage
  useEffect(() => {
    if (storageKey === false) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(config));
    } catch {
      // storage full or blocked — ignore
    }
  }, [config, storageKey]);

  const setBaseColor = useCallback(
    (name: BaseColorName) => setConfig((c) => ({ ...c, baseColor: name })),
    [],
  );
  const setPrimaryColor = useCallback(
    (name: PrimaryColorName) =>
      setConfig((c) => ({ ...c, primaryColor: name })),
    [],
  );
  const setRadius = useCallback(
    (value: RadiusValue) => setConfig((c) => ({ ...c, radius: value })),
    [],
  );
  const setMode = useCallback(
    (mode: ThemeMode) => setConfig((c) => ({ ...c, mode })),
    [],
  );
  const toggleMode = useCallback(
    () =>
      setConfig((c) => ({
        ...c,
        mode: c.mode === "light" ? "dark" : "light",
      })),
    [],
  );
  const resetTheme = useCallback(
    () => setConfig(resolvedDefault),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [resolvedDefault.baseColor, resolvedDefault.primaryColor, resolvedDefault.radius, resolvedDefault.mode],
  );

  const options = useMemo(
    () => ({
      baseColors: BASE_COLORS,
      primaryColors: PRIMARY_COLORS,
      radiusValues: RADIUS_OPTIONS,
    }),
    [],
  );

  const value = useMemo<ThemeContextValue>(
    () => ({
      config,
      setBaseColor,
      setPrimaryColor,
      setRadius,
      setMode,
      toggleMode,
      resetTheme,
      options,
    }),
    [config, setBaseColor, setPrimaryColor, setRadius, setMode, toggleMode, resetTheme, options],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within a <ThemeProvider>");
  }
  return ctx;
}
