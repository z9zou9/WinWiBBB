import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";

export type ThemeMode = "light" | "dark" | "system" | "midnight-gold";
export type TabBarStyle = "liquid-gold" | "neumorphic";

interface SettingsContextType {
  currency: string;
  setCurrency: (c: string) => void;
  invoiceLanguage: "fr" | "en" | "ar";
  setInvoiceLanguage: (l: "fr" | "en" | "ar") => void;
  themeMode: ThemeMode;
  setThemeMode: (m: ThemeMode) => void;
  tabBarStyle: TabBarStyle;
  setTabBarStyle: (s: TabBarStyle) => void;
}

const SettingsContext = createContext<SettingsContextType>({
  currency: "DA",
  setCurrency: () => {},
  invoiceLanguage: "fr",
  setInvoiceLanguage: () => {},
  themeMode: "midnight-gold",
  setThemeMode: () => {},
  tabBarStyle: "neumorphic",
  setTabBarStyle: () => {},
});

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState("DA");
  const [invoiceLanguage, setInvoiceLanguageState] = useState<"fr" | "en" | "ar">("fr");
  const [themeMode, setThemeModeState] = useState<ThemeMode>("midnight-gold");
  const [tabBarStyle, setTabBarStyleState] = useState<TabBarStyle>("neumorphic");

  useEffect(() => {
    Promise.all([
      AsyncStorage.getItem("@currency"),
      AsyncStorage.getItem("@invoiceLanguage"),
      AsyncStorage.getItem("@themeMode"),
      AsyncStorage.getItem("@tabBarStyle"),
    ]).then(([cur, lang, theme, tbar]) => {
      if (cur) setCurrencyState(cur);
      if (lang && (lang === "fr" || lang === "en" || lang === "ar")) {
        setInvoiceLanguageState(lang as "fr" | "en" | "ar");
      }
      if (theme && (theme === "light" || theme === "dark" || theme === "system" || theme === "midnight-gold")) {
        setThemeModeState(theme as ThemeMode);
      }
      if (tbar && (tbar === "liquid-gold" || tbar === "neumorphic")) {
        setTabBarStyleState(tbar as TabBarStyle);
      }
    });
  }, []);

  const setCurrency = async (c: string) => {
    setCurrencyState(c);
    await AsyncStorage.setItem("@currency", c);
  };

  const setInvoiceLanguage = async (l: "fr" | "en" | "ar") => {
    setInvoiceLanguageState(l);
    await AsyncStorage.setItem("@invoiceLanguage", l);
  };

  const setThemeMode = async (m: ThemeMode) => {
    setThemeModeState(m);
    await AsyncStorage.setItem("@themeMode", m);
  };

  const setTabBarStyle = async (s: TabBarStyle) => {
    setTabBarStyleState(s);
    await AsyncStorage.setItem("@tabBarStyle", s);
  };

  return (
    <SettingsContext.Provider
      value={{ currency, setCurrency, invoiceLanguage, setInvoiceLanguage, themeMode, setThemeMode, tabBarStyle, setTabBarStyle }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  return useContext(SettingsContext);
}
