import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

import { GlassButton } from "@/components/GlassButton";
import { useLanguage } from "@/context/LanguageContext";
import { useSettings } from "@/context/SettingsContext";
import { useColors } from "@/hooks/useColors";

interface RevenueCardProps {
  totalRevenue: number;
  invoiceCount: number;
  onNewInvoice: () => void;
  growthBadge?: React.ReactNode;
}

export function RevenueCard({ totalRevenue, invoiceCount, onNewInvoice, growthBadge }: RevenueCardProps) {
  const colors = useColors();
  const { t, isRTL } = useLanguage();
  const { currency } = useSettings();
  const now = new Date();
  const dateStr = `${String(now.getDate()).padStart(2, "0")}/${String(now.getMonth() + 1).padStart(2, "0")}/${now.getFullYear()}`;

  const isGold = (colors as any).isGold === true;
  const glowColor1 = isGold ? "rgba(253,230,138,0.14)" : "rgba(167,139,250,0.22)";
  const glowColor2 = isGold ? "rgba(99,102,241,0.12)"  : "rgba(52,211,153,0.12)";
  const glowColor3 = isGold ? "rgba(253,230,138,0.08)" : "rgba(251,191,36,0.08)";

  return (
    <Animated.View
      entering={FadeInDown.delay(60).springify()}
      style={[styles.wrapper, { shadowColor: colors.cardGradientAccent }]}
    >
      <View style={styles.card}>
        {/* Background layers — driven by theme palette */}
        <View style={[StyleSheet.absoluteFillObject, { backgroundColor: colors.cardGradientStart }]} />
        <View style={[styles.bgRight, { backgroundColor: colors.cardGradientEnd }]} />

        {/* Decorative glows */}
        <View style={[styles.glow1, { backgroundColor: glowColor1 }]} />
        <View style={[styles.glow2, { backgroundColor: glowColor2 }]} />
        <View style={[styles.glow3, { backgroundColor: glowColor3 }]} />

        {/* TOP ROW — fixed layout, no RTL flip to avoid clipping */}
        <View style={styles.topRow}>
          {/* Invoice count badge — left side */}
          <View style={styles.invoiceCountBadge}>
            <Text style={styles.invoiceCountText}>{invoiceCount} {t.totalInvoices}</Text>
          </View>

          {/* Brand — right side */}
          <View style={styles.brandBadge}>
            <Ionicons name="receipt-outline" size={14} color="rgba(255,255,255,0.85)" />
            <Text style={styles.brandText}>SnapInvoice</Text>
          </View>
        </View>

        {/* AMOUNT */}
        <View style={styles.amountSection}>
          <Text style={styles.amountLabel}>{t.totalRevenue}</Text>
          <Text style={styles.amountValue} numberOfLines={1} adjustsFontSizeToFit>
            {totalRevenue.toLocaleString("fr-DZ", { minimumFractionDigits: 0, maximumFractionDigits: 0 })} {currency}
          </Text>
          {growthBadge}
        </View>

        {/* BOTTOM ROW */}
        <View style={[styles.bottomRow, { flexDirection: isRTL ? "row-reverse" : "row" }]}>
          <Text style={styles.dateText}>{dateStr}</Text>
          <GlassButton
            label={t.createInvoice}
            icon={<Ionicons name="add" size={14} color="rgba(255,255,255,0.9)" />}
            onPress={onNewInvoice}
            accentColor="#FFFFFF"
            size="sm"
          />
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: 16,
    borderRadius: 24,
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.35,
    shadowRadius: 24,
    elevation: 14,
  },
  card: {
    borderRadius: 24,
    padding: 20,
    overflow: "hidden",
    minHeight: 195,
    justifyContent: "space-between",
  },
  bgRight: {
    position: "absolute",
    width: "60%",
    height: "100%",
    right: 0,
    opacity: 0.55,
    borderTopRightRadius: 24,
    borderBottomRightRadius: 24,
  },
  glow1: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    top: -60,
    right: -40,
  },
  glow2: {
    position: "absolute",
    width: 140,
    height: 140,
    borderRadius: 70,
    bottom: -30,
    right: 40,
  },
  glow3: {
    position: "absolute",
    width: 90,
    height: 90,
    borderRadius: 45,
    bottom: 20,
    left: -15,
  },

  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
  },
  invoiceCountBadge: {
    backgroundColor: "rgba(255,255,255,0.18)",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    flexShrink: 1,
    marginRight: 8,
  },
  invoiceCountText: {
    color: "rgba(255,255,255,0.88)",
    fontSize: 11,
    fontFamily: "Inter_500Medium",
  },
  brandBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    flexShrink: 0,
  },
  brandText: {
    color: "rgba(255,255,255,0.9)",
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.3,
  },

  amountSection: {
    gap: 4,
    paddingVertical: 6,
  },
  amountLabel: {
    color: "rgba(255,255,255,0.55)",
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    textTransform: "uppercase",
    letterSpacing: 1.2,
  },
  amountValue: {
    color: "#FFFFFF",
    fontSize: 40,
    fontFamily: "Inter_700Bold",
    letterSpacing: -1,
  },

  bottomRow: {
    alignItems: "center",
    justifyContent: "space-between",
  },
  dateText: {
    color: "rgba(255,255,255,0.45)",
    fontSize: 12,
    fontFamily: "Inter_400Regular",
  },
  newInvoiceBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },
  newInvoiceBtnText: {
    color: "#fff",
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
  },
});
