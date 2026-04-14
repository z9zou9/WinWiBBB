import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, { FadeInRight, FadeInLeft } from "react-native-reanimated";

import { useLanguage } from "@/context/LanguageContext";
import { useColors } from "@/hooks/useColors";
import { useSettings } from "@/context/SettingsContext";

interface RankingItem {
  id: string;
  name: string;
  subtitle: string;
  total: number;
}

interface TopRankingListProps {
  title: string;
  items: RankingItem[];
  accentColor: string;
  emptyMessage: string;
}

const RANK_COLORS = ["#FBBF24", "#94A3B8", "#CD7C43", "#7C6FF7", "#34D399"];

export function TopRankingList({ title, items, accentColor, emptyMessage }: TopRankingListProps) {
  const colors = useColors();
  const { currency } = useSettings();
  const { isRTL } = useLanguage();

  return (
    <View style={styles.section}>
      <Text style={[styles.title, { color: colors.foreground, textAlign: isRTL ? "right" : "left" }]}>{title}</Text>
      {items.length === 0 ? (
        <View style={[styles.emptyBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>{emptyMessage}</Text>
        </View>
      ) : (
        <View style={[styles.list, { backgroundColor: colors.card, borderColor: colors.border }]}>
          {items.map((item, i) => (
            <Animated.View
              key={item.id}
              entering={isRTL ? FadeInLeft.delay(i * 60).springify() : FadeInRight.delay(i * 60).springify()}
            >
              <View
                style={[
                  styles.row,
                  { flexDirection: isRTL ? "row-reverse" : "row" },
                  i < items.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.border },
                ]}
              >
                <View style={[styles.rankBadge, { backgroundColor: RANK_COLORS[i] + "22" }]}>
                  <Text style={[styles.rankText, { color: RANK_COLORS[i] }]}>{i + 1}</Text>
                </View>
                <View style={[styles.info, { alignItems: isRTL ? "flex-end" : "flex-start" }]}>
                  <Text style={[styles.name, { color: colors.foreground }]} numberOfLines={1}>
                    {item.name}
                  </Text>
                  <Text style={[styles.subtitle, { color: colors.mutedForeground }]} numberOfLines={1}>
                    {item.subtitle}
                  </Text>
                </View>
                <Text style={[styles.amount, { color: accentColor }]}>
                  {item.total.toLocaleString("fr-DZ", { minimumFractionDigits: 0, maximumFractionDigits: 0 })} {currency}
                </Text>
              </View>
            </Animated.View>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginHorizontal: 16,
  },
  title: {
    fontSize: 17,
    fontFamily: "Inter_700Bold",
    marginBottom: 12,
  },
  list: {
    borderRadius: 20,
    borderWidth: 1,
    overflow: "hidden",
  },
  row: {
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 13,
    gap: 12,
  },
  rankBadge: {
    width: 30,
    height: 30,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  rankText: {
    fontSize: 13,
    fontFamily: "Inter_700Bold",
  },
  info: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
  subtitle: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
  },
  amount: {
    fontSize: 13,
    fontFamily: "Inter_700Bold",
  },
  emptyBox: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 20,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
  },
});
