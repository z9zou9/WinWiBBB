import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Language, useLanguage } from "@/context/LanguageContext";
import { useSettings } from "@/context/SettingsContext";
import { useColors } from "@/hooks/useColors";

interface OptionChipProps {
  label: string;
  selected: boolean;
  onPress: () => void;
}

function OptionChip({ label, selected, onPress }: OptionChipProps) {
  const colors = useColors();
  return (
    <TouchableOpacity
      style={[
        styles.chip,
        selected
          ? { backgroundColor: colors.primary, borderColor: colors.primary }
          : { backgroundColor: colors.muted, borderColor: colors.border },
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={[styles.chipText, { color: selected ? "#fff" : colors.foreground }]}>{label}</Text>
    </TouchableOpacity>
  );
}

interface SectionCardProps {
  title: string;
  children: React.ReactNode;
}

function SectionCard({ title, children }: SectionCardProps) {
  const colors = useColors();
  return (
    <View style={[styles.sectionCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>{title}</Text>
      {children}
    </View>
  );
}

export default function SettingsScreen() {
  const colors = useColors();
  const { t, isRTL, language, setLanguage } = useLanguage();
  const { currency, setCurrency, invoiceLanguage, setInvoiceLanguage } = useSettings();
  const insets = useSafeAreaInsets();

  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;
  const bottomPad = Platform.OS === "web" ? 120 : 120;

  const languages: { code: Language; label: string; native: string }[] = [
    { code: "ar", label: "Arabic", native: "العربية" },
    { code: "fr", label: "French", native: "Français" },
    { code: "en", label: "English", native: "English" },
  ];

  const invoiceLangs = [
    { code: "fr" as const, label: "Français" },
    { code: "ar" as const, label: "العربية" },
    { code: "en" as const, label: "English" },
  ];

  const currencies = ["DA", "EUR", "USD", "MAD", "TND"];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.border, paddingTop: topPad + 8 }]}>
        <Text style={[styles.title, { color: colors.foreground, textAlign: isRTL ? "right" : "left" }]}>
          {t.settings}
        </Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: bottomPad, gap: 0 }} showsVerticalScrollIndicator={false}>
        {/* App Identity card */}
        <View style={[styles.identityCard, { backgroundColor: colors.primary }]}>
          <View style={[styles.appIconCircle, { backgroundColor: "rgba(255,255,255,0.18)" }]}>
            <Ionicons name="receipt-outline" size={32} color="#fff" />
          </View>
          <View>
            <Text style={styles.appName}>SnapInvoice</Text>
            <Text style={styles.appVersion}>Version 1.0.0</Text>
          </View>
        </View>

        <View style={styles.cards}>
          <SectionCard title={t.language.toUpperCase()}>
            <View style={styles.chipRow}>
              {languages.map((lang) => (
                <OptionChip
                  key={lang.code}
                  label={lang.native}
                  selected={language === lang.code}
                  onPress={() => setLanguage(lang.code)}
                />
              ))}
            </View>
          </SectionCard>

          <SectionCard title={t.invoiceLanguage.toUpperCase()}>
            <View style={styles.chipRow}>
              {invoiceLangs.map((lang) => (
                <OptionChip
                  key={lang.code}
                  label={lang.label}
                  selected={invoiceLanguage === lang.code}
                  onPress={() => setInvoiceLanguage(lang.code)}
                />
              ))}
            </View>
          </SectionCard>

          <SectionCard title={t.currency.toUpperCase()}>
            <View style={styles.chipRow}>
              {currencies.map((cur) => (
                <OptionChip
                  key={cur}
                  label={cur}
                  selected={currency === cur}
                  onPress={() => setCurrency(cur)}
                />
              ))}
            </View>
          </SectionCard>

          {/* Info rows */}
          <View style={[styles.infoCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            {[
              { icon: "shield-checkmark-outline" as const, label: "Données locales uniquement", sub: "Vos données ne quittent jamais votre appareil" },
              { icon: "wifi-outline" as const, label: "Mode hors ligne", sub: "Fonctionne sans connexion internet" },
            ].map((item, i, arr) => (
              <View
                key={item.label}
                style={[
                  styles.infoRow,
                  i < arr.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.divider },
                  { flexDirection: isRTL ? "row-reverse" : "row" },
                ]}
              >
                <View style={[styles.infoIcon, { backgroundColor: colors.secondary }]}>
                  <Ionicons name={item.icon} size={18} color={colors.primary} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.infoLabel, { color: colors.foreground }]}>{item.label}</Text>
                  <Text style={[styles.infoSub, { color: colors.mutedForeground }]}>{item.sub}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
  },
  title: {
    fontSize: 24,
    fontFamily: "Inter_700Bold",
  },
  identityCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    marginHorizontal: 16,
    marginTop: 20,
    marginBottom: 4,
    borderRadius: 20,
    padding: 20,
  },
  appIconCircle: {
    width: 60,
    height: 60,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  appName: {
    color: "#fff",
    fontSize: 20,
    fontFamily: "Inter_700Bold",
  },
  appVersion: {
    color: "rgba(255,255,255,0.6)",
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
  },
  cards: {
    padding: 16,
    gap: 12,
  },
  sectionCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    gap: 12,
  },
  sectionLabel: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.8,
  },
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
  },
  infoCard: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: "hidden",
  },
  infoRow: {
    padding: 16,
    alignItems: "center",
    gap: 12,
  },
  infoIcon: {
    width: 38,
    height: 38,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  infoLabel: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
  },
  infoSub: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
  },
});
