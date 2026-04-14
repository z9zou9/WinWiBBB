import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Language, useLanguage } from "@/context/LanguageContext";
import { useSettings } from "@/context/SettingsContext";
import { useColors } from "@/hooks/useColors";

interface SettingsRowProps {
  label: string;
  children: React.ReactNode;
  isRTL: boolean;
}

function SettingsRow({ label, children, isRTL }: SettingsRowProps) {
  const colors = useColors();
  return (
    <View style={[styles.row, { borderBottomColor: colors.divider, flexDirection: isRTL ? "row-reverse" : "row" }]}>
      <Text style={[styles.rowLabel, { color: colors.foreground }]}>{label}</Text>
      {children}
    </View>
  );
}

interface SelectOptionProps {
  value: string;
  label: string;
  selected: boolean;
  onPress: () => void;
}

function SelectOption({ value, label, selected, onPress }: SelectOptionProps) {
  const colors = useColors();
  return (
    <TouchableOpacity
      style={[
        styles.option,
        selected && { backgroundColor: colors.primary + "18", borderColor: colors.primary },
        !selected && { borderColor: colors.border },
      ]}
      onPress={onPress}
    >
      <Text style={[styles.optionText, { color: selected ? colors.primary : colors.foreground }]}>{label}</Text>
    </TouchableOpacity>
  );
}

export default function SettingsScreen() {
  const colors = useColors();
  const { t, isRTL, language, setLanguage } = useLanguage();
  const { currency, setCurrency, invoiceLanguage, setInvoiceLanguage } = useSettings();
  const insets = useSafeAreaInsets();

  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;
  const bottomPad = Platform.OS === "web" ? 100 : 100;

  const currencies = ["DA", "EUR", "USD", "MAD", "TND"];
  const languages: { code: Language; label: string }[] = [
    { code: "ar", label: "العربية" },
    { code: "fr", label: "Français" },
    { code: "en", label: "English" },
  ];
  const invoiceLanguages = [
    { code: "fr" as const, label: "Français" },
    { code: "ar" as const, label: "العربية" },
    { code: "en" as const, label: "English" },
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.border, paddingTop: topPad + 8 }]}>
        <Text style={[styles.title, { color: colors.foreground, textAlign: isRTL ? "right" : "left" }]}>{t.settings}</Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: bottomPad }} showsVerticalScrollIndicator={false}>
        {/* Language */}
        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.mutedForeground, textAlign: isRTL ? "right" : "left" }]}>{t.language}</Text>
          <View style={styles.options}>
            {languages.map((lang) => (
              <SelectOption
                key={lang.code}
                value={lang.code}
                label={lang.label}
                selected={language === lang.code}
                onPress={() => setLanguage(lang.code)}
              />
            ))}
          </View>
        </View>

        {/* Invoice Language */}
        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.mutedForeground, textAlign: isRTL ? "right" : "left" }]}>{t.invoiceLanguage}</Text>
          <View style={styles.options}>
            {invoiceLanguages.map((lang) => (
              <SelectOption
                key={lang.code}
                value={lang.code}
                label={lang.label}
                selected={invoiceLanguage === lang.code}
                onPress={() => setInvoiceLanguage(lang.code)}
              />
            ))}
          </View>
        </View>

        {/* Currency */}
        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.mutedForeground, textAlign: isRTL ? "right" : "left" }]}>{t.currency}</Text>
          <View style={styles.options}>
            {currencies.map((cur) => (
              <SelectOption
                key={cur}
                value={cur}
                label={cur}
                selected={currency === cur}
                onPress={() => setCurrency(cur)}
              />
            ))}
          </View>
        </View>

        {/* App info */}
        <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border, alignItems: "center", gap: 4 }]}>
          <View style={[styles.appIconBox, { backgroundColor: colors.primary }]}>
            <Ionicons name="receipt-outline" size={28} color="#fff" />
          </View>
          <Text style={[styles.appNameText, { color: colors.foreground }]}>SnapInvoice</Text>
          <Text style={[styles.versionText, { color: colors.mutedForeground }]}>v1.0.0</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: 16,
    paddingBottom: 14,
    borderBottomWidth: 1,
  },
  title: {
    fontSize: 24,
    fontFamily: "Inter_700Bold",
  },
  section: {
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    gap: 12,
  },
  sectionTitle: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  options: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  option: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1.5,
  },
  optionText: {
    fontSize: 14,
    fontFamily: "Inter_500Medium",
  },
  row: {
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  rowLabel: {
    fontSize: 15,
    fontFamily: "Inter_400Regular",
  },
  appIconBox: {
    width: 60,
    height: 60,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  appNameText: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
  },
  versionText: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
  },
});
