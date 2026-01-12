import { createContext, ReactNode, useMemo, useState } from "react";

// Type for colors
type ThemeColors = {
  primary?: string;
  secondary?: string;
  success?: string;
  gray50?: string;
  gray100?: string;
  gray200?: string;
  gray800?: string;
  gray900?: string;
  yallaCyan?: string;
  yallaMagenta?: string;
  yallaYellow?: string;
  danger?: string;
};

// Context type
type ThemeContextType = {
  theme: "light" | "dark";
  colors: ThemeColors;
  toggleTheme: () => void;
};

// 1. Create context
export const ThemeContext = createContext<ThemeContextType | null>(null);

const lightColors: ThemeColors = {
  primary: "#001CE1",
  secondary: "#FF6D00",
  success: "#00C853",
  gray50: "#F9FAFB",
  gray100: "#F3F4F6",
  gray200: "#E5E7EB",
  gray800: "#1F2937",
  gray900: "#111827",
  yallaCyan: "#00E5FF",
  yallaMagenta: "#D500F9",
  yallaYellow: "#FFEA00",
  danger: "red",
};

const darkColors: ThemeColors = {
  primary: "#001CE1",
  secondary: "#ff9e40",
  success: "#00C853",
  gray50: "#111827",
  gray100: "#1F2937",
  gray200: "#374151",
  gray800: "#D1D5DB",
  gray900: "#F3F4F6",
  yallaCyan: "#00E5FF",
  yallaMagenta: "#D500F9",
  yallaYellow: "#FFEA00",
};

// 3. Create provider
export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  const toggleTheme = () =>
    setTheme((prev) => (prev === "light" ? "dark" : "light"));

  // Memoize colors to avoid unnecessary re-renders
  const colors = useMemo(
    () => (theme === "light" ? lightColors : darkColors),
    [theme]
  );

  return (
    <ThemeContext.Provider value={{ theme, colors, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
