import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

import { useLanguage } from "@/context/LanguageContext";
import { useColors } from "@/hooks/useColors";
import { useSettings } from "@/context/SettingsContext";

interface StatTileProps {
  label: string;
  value: number;
  icon: React.ComponentProps<typeof Ionicons>["name"];
  color: string;
  index: number;
  currency: string;
  isRTL: boolean;
}

function StatTile({ label, value, icon, color, index, currency, isRTL }: StatTileProps) {
  const colors = useColors();
  return (
    <Animated.View
      entering={FadeInDown.delay(index * 80).springify()}
      style={[styles.tile, { backgroundColor: colors.card, borderColor: colors.border }]}
    >
      <View style={[styles.tileIcon, { backgroundColor: color + "22", alignSelf: isRTL ? "flex-end" : "flex-start" }]}>
        <Ionicons name={icon} size={18} color={color} />
      </View>
      <Text style={[styles.tileValue, { color: colors.foreground, textAlign: isRTL ? "right" : "left" }]} numberOfLines={1} adjustsFontSizeToFit>
        {value.toLocaleString("fr-DZ", { minimumFractionDigits: 0, maximumFractionDigits: 0 })} {currency}
      </Text>
      <Text style={[styles.tileLabel, { color: colors.mutedForeground, textAlign: isRTL ? "right" : "left" }]} numberOfLines={1}>
        {label}
      </Text>
    </Animated.View>
  );
}

interface RevenueStatsGridProps {
  todayRevenue: number;
  weekRevenue: number;
  monthRevenue: number;
  averageInvoiceValue: number;
}

export function RevenueStatsGrid({ todayRevenue, weekRevenue, monthRevenue, averageInvoiceValue }: RevenueStatsGridProps) {
  const { currency } = useSettings();
  const { t, isRTL } = useLanguage();

  const tiles = [
    { label: t.today, value: todayRevenue, icon: "sunny-outline" as const, color: "#FBBF24" },
    { label: t.thisWeek, value: weekRevenue, icon: "calendar-outline" as const, color: "#34D399" },
    { label: t.thisMonth, value: monthRevenue, icon: "stats-chart-outline" as const, color: "#7C6FF7" },
    { label: t.avgInvoice, value: averageInvoiceValue, icon: "receipt-outline" as const, color: "#06B6D4" },
  ];

  return (
    <View style={styles.grid}>
      {tiles.map((tile, i) => (
        <StatTile
          key={tile.label}
          label={tile.label}
          value={tile.value}
          icon={tile.icon}
          color={tile.color}
          index={i}
          currency={currency}
          isRTL={isRTL}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginHorizontal: 16,
  },
  tile: {
    width: "47.5%",
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    gap: 6,
    minHeight: 96,
    justifyContent: "center",
  },
  tileIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 2,
  },
  tileValue: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
  },
  tileLabel: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
  },
});
