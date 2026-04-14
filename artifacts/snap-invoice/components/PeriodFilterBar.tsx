import React from "react";
import { I18nManager, ScrollView, StyleSheet, Text, TouchableOpacity } from "react-native";

import { useLanguage } from "@/context/LanguageContext";
import { useColors } from "@/hooks/useColors";

export type Period = "today" | "week" | "month" | "all";

interface PeriodFilterBarProps {
  activePeriod: Period;
  onPeriodChange: (period: Period) => void;
}

export function PeriodFilterBar({ activePeriod, onPeriodChange }: PeriodFilterBarProps) {
  const colors = useColors();
  const { t, isRTL } = useLanguage();

  const PILLS: { key: Period; label: string }[] = [
    { key: "today", label: t.today },
    { key: "week", label: t.thisWeek },
    { key: "month", label: t.thisMonth },
    { key: "all", label: t.allTime },
  ];

  const pills = isRTL ? [...PILLS].reverse() : PILLS;

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={[styles.row, { flexDirection: isRTL ? "row-reverse" : "row" }]}
      style={styles.scroll}
    >
      {pills.map((pill) => {
        const isActive = pill.key === activePeriod;
        return (
          <TouchableOpacity
            key={pill.key}
            style={[
              styles.pill,
              {
                backgroundColor: isActive ? colors.primary : colors.card,
                borderColor: isActive ? colors.primary : colors.border,
              },
            ]}
            onPress={() => onPeriodChange(pill.key)}
            activeOpacity={0.75}
          >
            <Text
              style={[
                styles.pillText,
                { color: isActive ? "#fff" : colors.mutedForeground },
              ]}
            >
              {pill.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    marginBottom: 4,
  },
  row: {
    paddingHorizontal: 16,
    gap: 8,
    paddingVertical: 4,
  },
  pill: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 24,
    borderWidth: 1,
  },
  pillText: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
  },
});
