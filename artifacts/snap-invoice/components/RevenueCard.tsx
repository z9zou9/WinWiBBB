import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Animated, {
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
} from "react-native-reanimated";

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
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = () => {
    scale.value = withSequence(
      withSpring(0.96, { damping: 14 }),
      withSpring(1, { damping: 12 })
    );
    onNewInvoice();
  };

  const now = new Date();
  const dateStr = `${String(now.getDate()).padStart(2, "0")}/${String(now.getMonth() + 1).padStart(2, "0")}/${now.getFullYear()}`;

  return (
    <Animated.View entering={FadeInDown.delay(60).springify()} style={[styles.wrapper, animStyle]}>
      <View style={styles.card}>
        {/* Rich multi-layer background */}
        <View style={[styles.bgLayer1, { backgroundColor: "#6D28D9" }]} />
        <View style={[styles.bgLayer2, { backgroundColor: "#7C6FF7" }]} />

        {/* Decorative glows */}
        <View style={[styles.glow1, { backgroundColor: "rgba(167,139,250,0.2)" }]} />
        <View style={[styles.glow2, { backgroundColor: "rgba(52,211,153,0.12)" }]} />
        <View style={[styles.glow3, { backgroundColor: "rgba(251,191,36,0.08)" }]} />

        <View style={[styles.topRow, { flexDirection: isRTL ? "row-reverse" : "row" }]}>
          <View style={styles.brandBadge}>
            <Ionicons name="receipt-outline" size={15} color="rgba(255,255,255,0.9)" />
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
          <TouchableOpacity style={styles.newInvoiceBtn} onPress={handlePress} activeOpacity={0.8}>
            <Ionicons name="add" size={14} color="#fff" />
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
    shadowColor: "#7C6FF7",
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.5,
    shadowRadius: 24,
    elevation: 14,
  },
  card: {
    borderRadius: 24,
    padding: 22,
    overflow: "hidden",
    minHeight: 195,
    justifyContent: "space-between",
    backgroundColor: "#4C1D95",
  },
  bgLayer1: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.85,
  },
  bgLayer2: {
    position: "absolute",
    width: "70%",
    height: "100%",
    right: 0,
    opacity: 0.6,
    borderRadius: 24,
  },
  glow1: {
    position: "absolute",
    width: 220,
    height: 220,
    borderRadius: 110,
    top: -70,
    right: -50,
  },
  glow2: {
    position: "absolute",
    width: 160,
    height: 160,
    borderRadius: 80,
    bottom: -40,
    right: 30,
  },
  glow3: {
    position: "absolute",
    width: 100,
    height: 100,
    borderRadius: 50,
    bottom: 20,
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
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.5,
  },
  invoiceCountBadge: {
    backgroundColor: "rgba(255,255,255,0.18)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
  },
  invoiceCountText: {
    color: "rgba(255,255,255,0.85)",
    fontSize: 11,
    fontFamily: "Inter_500Medium",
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
