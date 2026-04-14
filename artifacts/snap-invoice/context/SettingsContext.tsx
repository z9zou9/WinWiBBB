import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";

interface SettingsContextType {
  currency: string;
  setCurrency: (c: string) => void;
  invoiceLanguage: "fr" | "en" | "ar";
  setInvoiceLanguage: (l: "fr" | "en" | "ar") => void;
}

const SettingsContext = createContext<SettingsContextType>({
  currency: "DA",
  setCurrency: () => {},
  invoiceLanguage: "fr",
  setInvoiceLanguage: () => {},
});

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState("DA");
  const [invoiceLanguage, setInvoiceLanguageState] = useState<"fr" | "en" | "ar">("fr");

  useEffect(() => {
    Promise.all([
      AsyncStorage.getItem("@currency"),
      AsyncStorage.getItem("@invoiceLanguage"),
    ]).then(([cur, lang]) => {
      if (cur) setCurrencyState(cur);
      if (lang && (lang === "fr" || lang === "en" || lang === "ar")) {
        setInvoiceLanguageState(lang as "fr" | "en" | "ar");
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

  return (
    <SettingsContext.Provider
      value={{ currency, setCurrency, invoiceLanguage, setInvoiceLanguage }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  return useContext(SettingsContext);
}
