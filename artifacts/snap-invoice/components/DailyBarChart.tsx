import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { DailyRevenue } from "@/context/InvoicesContext";
import { useLanguage } from "@/context/LanguageContext";
import { useColors } from "@/hooks/useColors";
import { useSettings } from "@/context/SettingsContext";

const LOCALE_MAP: Record<string, string> = {
  ar: "ar-DZ",
  fr: "fr-FR",
  en: "en-US",
};

function getLocaleDayLabel(dateStr: string, locale: string): string {
  const d = new Date(dateStr + "T12:00:00");
  return d.toLocaleDateString(locale, { weekday: "short" });
}

interface DailyBarChartProps {
  data: DailyRevenue[];
}

const BAR_MAX_HEIGHT = 90;

function Bar({
  item,
  maxValue,
  isToday,
  index,
  isRTL,
  dayLabel,
}: {
  item: DailyRevenue;
  maxValue: number;
  isToday: boolean;
  index: number;
  isRTL: boolean;
  dayLabel: string;
}) {
  const colors = useColors();
  const { currency } = useSettings();
  const heightAnim = useRef(new Animated.Value(0)).current;
  const [pressed, setPressed] = React.useState(false);

  const barHeight = maxValue > 0 ? Math.max((item.total / maxValue) * BAR_MAX_HEIGHT, item.total > 0 ? 4 : 0) : 0;

  useEffect(() => {
    Animated.spring(heightAnim, {
      toValue: barHeight,
      delay: index * 60,
      useNativeDriver: false,
      damping: 14,
      stiffness: 120,
    }).start();
  }, [barHeight]);

  const barColor = isToday ? colors.primary : colors.primary + "55";

  return (
    <TouchableOpacity
      style={styles.barWrapper}
      activeOpacity={0.8}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
    >
      {pressed && item.total > 0 && (
        <View style={[styles.tooltip, { backgroundColor: colors.foreground }]}>
          <Text style={[styles.tooltipText, { color: colors.background }]}>
            {item.total.toLocaleString()} {currency}
          </Text>
        </View>
      )}
      <View style={[styles.barTrack, { backgroundColor: colors.muted }]}>
        <Animated.View
          style={[
            styles.bar,
            {
              height: heightAnim,
              backgroundColor: barColor,
              shadowColor: colors.primary,
              shadowOpacity: isToday ? 0.5 : 0,
              shadowRadius: 6,
              shadowOffset: { width: 0, height: -2 },
              elevation: isToday ? 4 : 0,
            },
          ]}
        />
      </View>
      <Text
        style={[
          styles.dayLabel,
          {
            color: isToday ? colors.primary : colors.mutedForeground,
            fontFamily: isToday ? "Inter_700Bold" : "Inter_400Regular",
          },
        ]}
      >
        {dayLabel}
      </Text>
    </TouchableOpacity>
  );
}

export function DailyBarChart({ data }: DailyBarChartProps) {
  const colors = useColors();
  const { isRTL, language } = useLanguage();
  const locale = LOCALE_MAP[language] ?? "en-US";
  const maxValue = Math.max(...data.map((d) => d.total), 1);
  const todayStr = new Date().toISOString().split("T")[0];
  const displayData = isRTL ? [...data].reverse() : data;

  return (
    <View style={[styles.container, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={[styles.chartArea, { flexDirection: isRTL ? "row-reverse" : "row" }]}>
        {displayData.map((item, i) => (
          <Bar
            key={item.date}
            item={item}
            maxValue={maxValue}
            isToday={item.date === todayStr}
            index={i}
            isRTL={isRTL}
            dayLabel={getLocaleDayLabel(item.date, locale)}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    padding: 16,
  },
  chartArea: {
    alignItems: "flex-end",
    justifyContent: "space-between",
    height: BAR_MAX_HEIGHT + 36,
  },
  barWrapper: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 6,
    position: "relative",
  },
  barTrack: {
    width: 24,
    height: BAR_MAX_HEIGHT,
    borderRadius: 8,
    justifyContent: "flex-end",
    overflow: "hidden",
  },
  bar: {
    width: "100%",
    borderRadius: 8,
  },
  dayLabel: {
    fontSize: 10,
    textAlign: "center",
  },
  tooltip: {
    position: "absolute",
    top: -30,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    zIndex: 10,
  },
  tooltipText: {
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
  },
});
