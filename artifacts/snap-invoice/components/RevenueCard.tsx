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
        {/* Background layers */}
        <View style={[StyleSheet.absoluteFillObject, { backgroundColor: "#5B21B6" }]} />
        <View style={[styles.bgRight, { backgroundColor: "#7C6FF7" }]} />

        {/* Decorative glows */}
        <View style={styles.glow1} />
        <View style={styles.glow2} />
        <View style={styles.glow3} />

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
        </View>

        {/* BOTTOM ROW */}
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
    backgroundColor: "rgba(167,139,250,0.22)",
  },
  glow2: {
    position: "absolute",
    width: 140,
    height: 140,
    borderRadius: 70,
    bottom: -30,
    right: 40,
    backgroundColor: "rgba(52,211,153,0.12)",
  },
  glow3: {
    position: "absolute",
    width: 90,
    height: 90,
    borderRadius: 45,
    bottom: 20,
    left: -15,
    backgroundColor: "rgba(251,191,36,0.08)",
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
