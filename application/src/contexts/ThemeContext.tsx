import { createContext, useContext, useEffect, useState } from "react";
import { Appearance, ColorSchemeName } from "react-native";
import { darkTheme, lightTheme } from "../constants/Colors";
import AsyncStorageService from "../lib/AsyncStorage";
import { THEME, THEME_MODE } from "../types/theme";

interface ThemeContextType {
  theme: THEME;
  themeMode: THEME_MODE;
  setThemeMode: (theme: THEME_MODE) => void;
  isDarkMode: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: React.ReactNode;
}

const THEME_STORAGE_KEY = "theme_mode";

const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [themeMode, setThemeModeState] = useState<THEME_MODE>("system");
  const [systemColorScheme, setSystemColorScheme] = useState<ColorSchemeName>(
    Appearance.getColorScheme()
  );

  // Load saved theme mode from storage
  useEffect(() => {
    const loadThemeMode = async () => {
      try {
        const savedThemeMode = await AsyncStorageService.getItem(
          THEME_STORAGE_KEY
        );
        if (
          savedThemeMode &&
          ["light", "dark", "system"].includes(savedThemeMode as string)
        ) {
          setThemeModeState(savedThemeMode as THEME_MODE);
        }
      } catch (error) {
        console.warn("Failed to load theme mode:", error);
      }
    };

    loadThemeMode();
  }, []);

  // Listen to system theme changes
  useEffect(() => {
    const subscription = Appearance.addChangeListener(({ colorScheme }) => {
      setSystemColorScheme(colorScheme);
    });

    return () => subscription?.remove();
  }, []);

  // Save theme mode to storage
  const setThemeMode = async (mode: THEME_MODE) => {
    try {
      await AsyncStorageService.setItem(THEME_STORAGE_KEY, mode);
      setThemeModeState(mode);
    } catch (error) {
      console.warn("Failed to save theme mode:", error);
      setThemeModeState(mode); // Still update state even if storage fails
    }
  };

  // Determine current theme
  const isDarkMode =
    themeMode === "dark" ||
    (themeMode === "system" && systemColorScheme === "dark");

  const theme = isDarkMode ? darkTheme : lightTheme;

  const value: ThemeContextType = {
    theme: {
      dark: isDarkMode,
      colors: theme,
    },
    themeMode,
    setThemeMode,
    isDarkMode,
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

export { THEME_STORAGE_KEY, ThemeContext, ThemeProvider };

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
