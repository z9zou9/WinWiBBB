import { BlurView } from "expo-blur";
import * as Haptics from "expo-haptics";
import React from "react";
import { Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";

import { useColors } from "@/hooks/useColors";

function hexToRgb(hex: string): string {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  return `${r}, ${g}, ${b}`;
}

interface QuickActionButtonProps {
  icon: React.ReactNode;
  label: string;
  onPress: () => void;
  primary?: boolean;
  accentColor?: string;
}

export function QuickActionButton({ icon, label, onPress, primary, accentColor }: QuickActionButtonProps) {
  const colors = useColors();
  const accent = accentColor ?? colors.primary;

  const scale = useSharedValue(1);
  const glow = useSharedValue(0);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    shadowOpacity: interpolate(glow.value, [0, 1], [0.2, 0.6]),
  }));

  const handlePress = () => {
    scale.value = withSequence(
      withSpring(0.86, { damping: 9, stiffness: 300 }),
      withSpring(1.08, { damping: 12, stiffness: 200 }),
      withSpring(1,    { damping: 15, stiffness: 150 })
    );
    glow.value = withSequence(
      withTiming(1, { duration: 70 }),
      withTiming(0, { duration: 400 })
    );
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    }
    onPress();
  };

  const bg = primary
    ? accent
    : colors.isDark
    ? `rgba(${hexToRgb(accent)}, 0.18)`
    : `rgba(${hexToRgb(accent)}, 0.12)`;

  const borderColor = primary
    ? "transparent"
    : `rgba(${hexToRgb(accent)}, ${colors.isDark ? "0.35" : "0.25"})`;

  const radius = 20;

  return (
    <TouchableOpacity onPress={handlePress} activeOpacity={1} style={styles.container}>
      {/* Animated wrapper — NO overflow:hidden so icons paint correctly on Android */}
      <Animated.View
        style={[
          animStyle,
          styles.iconCircle,
          {
            shadowColor: accent,
            shadowOffset: { width: 0, height: 6 },
            shadowRadius: 14,
            elevation: primary ? 10 : 5,
            borderRadius: radius,
            borderWidth: primary ? 0 : 1,
            borderColor,
          },
        ]}
      >
        {/* Background/blur — clipped independently so icons are unaffected */}
        <View
          style={[
            StyleSheet.absoluteFillObject,
            { borderRadius: radius, overflow: "hidden" },
          ]}
        >
          {Platform.OS !== "web" && !primary && (
            <BlurView
              intensity={colors.isDark ? 40 : 25}
              tint={colors.isDark ? "dark" : "light"}
              style={StyleSheet.absoluteFillObject}
            />
          )}
          <View style={[StyleSheet.absoluteFillObject, { backgroundColor: bg }]} />
        </View>

        {/* Icon renders on top, outside the overflow-clipped layer */}
        <View style={styles.iconWrap}>{icon}</View>
      </Animated.View>
      <Text style={[styles.label, { color: colors.mutedForeground }]} numberOfLines={1}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    flex: 1,
    gap: 8,
  },
  iconCircle: {
    width: 58,
    height: 58,
    alignItems: "center",
    justifyContent: "center",
  },
  iconWrap: {
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontSize: 11,
    fontFamily: "Inter_500Medium",
    textAlign: "center",
  },
});
