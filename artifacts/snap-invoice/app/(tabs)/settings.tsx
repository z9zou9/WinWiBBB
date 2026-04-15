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
import { ScreenTransition } from "@/components/ScreenTransition";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Language, useLanguage } from "@/context/LanguageContext";
import { TabBarStyle, ThemeMode, useSettings } from "@/context/SettingsContext";
import { useColors } from "@/hooks/useColors";

interface OptionChipProps {
  label: string;
  selected: boolean;
  onPress: () => void;
  accentColor?: string;
}

function OptionChip({ label, selected, onPress, accentColor }: OptionChipProps) {
  const colors = useColors();
  const scale = useSharedValue(1);
  const bg = accentColor ?? colors.primary;

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = () => {
    scale.value = withSequence(
      withSpring(0.88, { damping: 10, stiffness: 280 }),
      withSpring(1.04, { damping: 12 }),
      withSpring(1, { damping: 15 })
    );
    onPress();
  };

  const selectedBg = `rgba(${hexChipToRgb(bg)}, ${colors.isDark ? "0.25" : "0.15"})`;
  const selectedBorder = `rgba(${hexChipToRgb(bg)}, ${colors.isDark ? "0.55" : "0.4"})`;

  return (
    <Animated.View style={animStyle}>
      <TouchableOpacity
        style={[
          styles.chip,
          selected
            ? { backgroundColor: selectedBg, borderColor: selectedBorder }
            : { backgroundColor: colors.muted, borderColor: colors.border },
        ]}
        onPress={handlePress}
        activeOpacity={0.85}
      >
        <Text style={[styles.chipText, { color: selected ? bg : colors.foreground }]}>{label}</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

function hexChipToRgb(hex: string): string {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  return `${r}, ${g}, ${b}`;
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
  const { currency, setCurrency, invoiceLanguage, setInvoiceLanguage, themeMode, setThemeMode, tabBarStyle, setTabBarStyle } = useSettings();
  const insets = useSafeAreaInsets();

  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;
  const bottomPad = 120;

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

  const themes: { code: ThemeMode; label: string; icon: React.ComponentProps<typeof Ionicons>["name"]; accent?: string }[] = [
    { code: "light",        label: "Clair",       icon: "sunny-outline" },
    { code: "dark",         label: "Sombre",      icon: "moon-outline" },
    { code: "system",       label: "Système",     icon: "phone-portrait-outline" },
    { code: "midnight-gold", label: "Or Minuit",  icon: "star-outline", accent: "#fde68a" },
  ];

  return (
    <ScreenTransition>
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.border, paddingTop: topPad + 8 }]}>
        <Text style={[styles.title, { color: colors.foreground, textAlign: isRTL ? "right" : "left" }]}>
          {t.settings}
        </Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: bottomPad }} showsVerticalScrollIndicator={false}>
        {/* App Identity */}
        <View style={[styles.identityCard, { backgroundColor: colors.primary }]}>
          <View style={[styles.appIconCircle, { backgroundColor: "rgba(255,255,255,0.18)" }]}>
            <Ionicons name="receipt-outline" size={32} color="#fff" />
          </View>
          <View>
            <Text style={styles.appName}>ShadowClan</Text>
            <Text style={styles.appVersion}>Version 1.0.0</Text>
          </View>
        </View>

        <View style={styles.cards}>

          {/* Theme toggle — PROMINENT */}
          <View style={[styles.themeCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={[styles.themeTitleRow, { flexDirection: isRTL ? "row-reverse" : "row" }]}>
              <View style={[styles.themeIconBox, { backgroundColor: colors.primary + "20" }]}>
                <Ionicons name={colors.isDark ? "moon" : "sunny"} size={18} color={colors.primary} />
              </View>
              <View style={{ flex: 1, alignItems: isRTL ? "flex-end" : "flex-start" }}>
                <Text style={[styles.themeTitle, { color: colors.foreground }]}>Apparence</Text>
                <Text style={[styles.themeSub, { color: colors.mutedForeground }]}>
                  {themeMode === "midnight-gold" ? "✦ Or Minuit (actif)" : `Mode actuel : ${themes.find((t) => t.code === themeMode)?.label}`}
                </Text>
              </View>
            </View>
            <View style={styles.themeOptions}>
              {themes.map((theme) => {
                const isActive = themeMode === theme.code;
                const bg = isActive ? (theme.accent ?? colors.primary) : colors.muted;
                const border = isActive ? (theme.accent ?? colors.primary) : colors.border;
                const textColor = isActive ? (theme.code === "midnight-gold" ? "#05060f" : "#fff") : colors.foreground;
                const iconColor = isActive ? (theme.code === "midnight-gold" ? "#05060f" : "#fff") : colors.mutedForeground;
                return (
                  <TouchableOpacity
                    key={theme.code}
                    style={[styles.themeOption, { backgroundColor: bg, borderColor: border }]}
                    onPress={() => setThemeMode(theme.code)}
                    activeOpacity={0.7}
                  >
                    <Ionicons name={theme.icon} size={18} color={iconColor} />
                    <Text style={[styles.themeOptionLabel, { color: textColor }]}>{theme.label}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Tab Bar Style — only visible in midnight-gold theme */}
          {themeMode === "midnight-gold" && (
          <View style={[styles.themeCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={[styles.themeTitleRow, { flexDirection: isRTL ? "row-reverse" : "row" }]}>
              <View style={[styles.themeIconBox, { backgroundColor: "#fbbf2420" }]}>
                <Ionicons name="apps-outline" size={18} color="#fbbf24" />
              </View>
              <View style={{ flex: 1, alignItems: isRTL ? "flex-end" : "flex-start" }}>
                <Text style={[styles.themeTitle, { color: colors.foreground }]}>Style de barre</Text>
                <Text style={[styles.themeSub, { color: colors.mutedForeground }]}>
                  {tabBarStyle === "neumorphic" ? "Neumorphique (défaut)" : "Or liquide"}
                </Text>
              </View>
            </View>
            <View style={styles.themeOptions}>
              {([
                { code: "neumorphic"  as const, label: "Neumorphique", icon: "layers-outline" as const },
                { code: "liquid-gold" as const, label: "Or liquide", icon: "star-outline" as const },
              ]).map((opt) => (
                <TouchableOpacity
                  key={opt.code}
                  style={[
                    styles.themeOption,
                    {
                      backgroundColor: tabBarStyle === opt.code
                        ? (opt.code === "liquid-gold" ? "#fbbf24" : colors.primary)
                        : colors.muted,
                      borderColor: tabBarStyle === opt.code
                        ? (opt.code === "liquid-gold" ? "#fbbf24" : colors.primary)
                        : colors.border,
                    },
                  ]}
                  onPress={() => setTabBarStyle(opt.code)}
                  activeOpacity={0.7}
                >
                  <Ionicons
                    name={opt.icon}
                    size={18}
                    color={tabBarStyle === opt.code ? (opt.code === "liquid-gold" ? "#1a1508" : "#fff") : colors.mutedForeground}
                  />
                  <Text style={[styles.themeOptionLabel, { color: tabBarStyle === opt.code ? (opt.code === "liquid-gold" ? "#1a1508" : "#fff") : colors.foreground }]}>
                    {opt.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
          )}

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
    </ScreenTransition>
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

  // Theme card
  themeCard: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 16,
    gap: 14,
  },
  themeTitleRow: {
    alignItems: "center",
    gap: 12,
  },
  themeIconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  themeTitle: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
  themeSub: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    marginTop: 1,
  },
  themeOptions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  themeOption: {
    flexBasis: "22%",
    flexGrow: 1,
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    gap: 6,
    borderRadius: 14,
    borderWidth: 1,
  },
  themeOptionLabel: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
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
