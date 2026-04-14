import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

import { useLanguage } from "@/context/LanguageContext";
import { useSettings } from "@/context/SettingsContext";
import { useColors } from "@/hooks/useColors";

interface RevenueCardProps {
  totalRevenue: number;
  invoiceCount: number;
  onNewInvoice: () => void;
}

export function RevenueCard({ totalRevenue, invoiceCount, onNewInvoice }: RevenueCardProps) {
  const colors = useColors();
  const { t, isRTL } = useLanguage();
  const { currency } = useSettings();

  const now = new Date();
  const dateStr = `${String(now.getDate()).padStart(2, "0")}/${String(now.getMonth() + 1).padStart(2, "0")}/${now.getFullYear()}`;

  return (
    <Animated.View entering={FadeInDown.delay(80).springify()} style={styles.wrapper}>
      <View style={styles.card}>
        {/* Decorative circles */}
        <View style={[styles.decorCircle1, { backgroundColor: "rgba(255,255,255,0.07)" }]} />
        <View style={[styles.decorCircle2, { backgroundColor: "rgba(100,149,255,0.15)" }]} />
        <View style={[styles.decorCircle3, { backgroundColor: "rgba(255,255,255,0.05)" }]} />

        <View style={[styles.topRow, { flexDirection: isRTL ? "row-reverse" : "row" }]}>
          <View style={styles.brandBadge}>
            <Ionicons name="receipt-outline" size={16} color="rgba(255,255,255,0.9)" />
            <Text style={styles.brandText}>SnapInvoice</Text>
          </View>
          <View style={styles.invoiceCountBadge}>
            <Text style={styles.invoiceCountText}>{invoiceCount} {t.totalInvoices}</Text>
          </View>
        </View>

        <View style={styles.amountSection}>
          <Text style={styles.amountLabel}>{t.totalRevenue}</Text>
          <Text style={styles.amountValue} numberOfLines={1} adjustsFontSizeToFit>
            {totalRevenue.toLocaleString("fr-DZ", { minimumFractionDigits: 0, maximumFractionDigits: 0 })} {currency}
          </Text>
        </View>

        <View style={[styles.bottomRow, { flexDirection: isRTL ? "row-reverse" : "row" }]}>
          <Text style={styles.dateText}>{dateStr}</Text>
          <TouchableOpacity style={styles.newInvoiceBtn} onPress={onNewInvoice} activeOpacity={0.8}>
            <Ionicons name="add" size={16} color="#fff" />
            <Text style={styles.newInvoiceBtnText}>{t.createInvoice}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: 16,
    borderRadius: 24,
    shadowColor: "#1B2CC1",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 12,
  },
  card: {
    backgroundColor: "#1B2CC1",
    borderRadius: 24,
    padding: 22,
    overflow: "hidden",
    minHeight: 190,
    justifyContent: "space-between",
  },
  decorCircle1: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    top: -60,
    right: -40,
  },
  decorCircle2: {
    position: "absolute",
    width: 140,
    height: 140,
    borderRadius: 70,
    bottom: -30,
    right: 40,
  },
  decorCircle3: {
    position: "absolute",
    width: 80,
    height: 80,
    borderRadius: 40,
    bottom: 40,
    left: -20,
  },
  topRow: {
    alignItems: "center",
    justifyContent: "space-between",
  },
  brandBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  brandText: {
    color: "rgba(255,255,255,0.9)",
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.5,
  },
  invoiceCountBadge: {
    backgroundColor: "rgba(255,255,255,0.15)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  invoiceCountText: {
    color: "rgba(255,255,255,0.85)",
    fontSize: 11,
    fontFamily: "Inter_500Medium",
  },
  amountSection: {
    gap: 4,
    paddingVertical: 8,
  },
  amountLabel: {
    color: "rgba(255,255,255,0.6)",
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  amountValue: {
    color: "#FFFFFF",
    fontSize: 38,
    fontFamily: "Inter_700Bold",
    letterSpacing: -1,
  },
  bottomRow: {
    alignItems: "center",
    justifyContent: "space-between",
  },
  dateText: {
    color: "rgba(255,255,255,0.5)",
    fontSize: 12,
    fontFamily: "Inter_400Regular",
  },
  newInvoiceBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(255,255,255,0.18)",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },
  newInvoiceBtnText: {
    color: "#fff",
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
  },
});
