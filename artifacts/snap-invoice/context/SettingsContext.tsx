import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";

export type ThemeMode = "light" | "dark" | "system";

interface SettingsContextType {
  currency: string;
  setCurrency: (c: string) => void;
  invoiceLanguage: "fr" | "en" | "ar";
  setInvoiceLanguage: (l: "fr" | "en" | "ar") => void;
  themeMode: ThemeMode;
  setThemeMode: (m: ThemeMode) => void;
}

const SettingsContext = createContext<SettingsContextType>({
  currency: "DA",
  setCurrency: () => {},
  invoiceLanguage: "fr",
  setInvoiceLanguage: () => {},
  themeMode: "light",
  setThemeMode: () => {},
});

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState("DA");
  const [invoiceLanguage, setInvoiceLanguageState] = useState<"fr" | "en" | "ar">("fr");
  const [themeMode, setThemeModeState] = useState<ThemeMode>("light");

  useEffect(() => {
    Promise.all([
      AsyncStorage.getItem("@currency"),
      AsyncStorage.getItem("@invoiceLanguage"),
      AsyncStorage.getItem("@themeMode"),
    ]).then(([cur, lang, theme]) => {
      if (cur) setCurrencyState(cur);
      if (lang && (lang === "fr" || lang === "en" || lang === "ar")) {
        setInvoiceLanguageState(lang as "fr" | "en" | "ar");
      }
      if (theme && (theme === "light" || theme === "dark" || theme === "system")) {
        setThemeModeState(theme as ThemeMode);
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

  return (
    <SettingsContext.Provider
      value={{ currency, setCurrency, invoiceLanguage, setInvoiceLanguage, themeMode, setThemeMode }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  return useContext(SettingsContext);
}
