import { BlurView } from "expo-blur";
import * as Haptics from "expo-haptics";
import React, { useRef } from "react";
import {
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";

import { useColors } from "@/hooks/useColors";

interface GlassButtonProps {
  label?: string;
  icon?: React.ReactNode;
  onPress: () => void;
  accentColor?: string;
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  style?: ViewStyle;
  solid?: boolean;
  disabled?: boolean;
}

const SIZE = {
  sm: { paddingH: 14, paddingV: 8,  radius: 14, fontSize: 12, gap: 5 },
  md: { paddingH: 18, paddingV: 11, radius: 18, fontSize: 14, gap: 7 },
  lg: { paddingH: 24, paddingV: 14, radius: 22, fontSize: 15, gap: 8 },
};

export function GlassButton({
  label,
  icon,
  onPress,
  accentColor,
  size = "md",
  fullWidth,
  style,
  solid,
  disabled,
}: GlassButtonProps) {
  const colors = useColors();
  const accent = accentColor ?? colors.primary;

  const scale = useSharedValue(1);
  const glow = useSharedValue(0);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    shadowOpacity: interpolate(glow.value, [0, 1], [0.18, 0.55]),
  }));

  const handlePress = () => {
    if (disabled) return;

    scale.value = withSequence(
      withSpring(0.91, { damping: 10, stiffness: 280 }),
      withSpring(1.05, { damping: 12, stiffness: 200 }),
      withSpring(1,    { damping: 14, stiffness: 160 })
    );

    glow.value = withSequence(
      withTiming(1, { duration: 80 }),
      withTiming(0, { duration: 320 })
    );

    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    }

    onPress();
  };

  const s = SIZE[size];
  const bg = solid
    ? accent
    : colors.isDark
    ? `rgba(${hexToRgb(accent)}, 0.18)`
    : `rgba(${hexToRgb(accent)}, 0.12)`;
  const border = `rgba(${hexToRgb(accent)}, ${solid ? "0" : colors.isDark ? "0.38" : "0.28"})`;
  const textColor = solid ? "#fff" : accent;

  const inner = (
    <View
      style={[
        styles.inner,
        {
          paddingHorizontal: s.paddingH,
          paddingVertical: s.paddingV,
          gap: s.gap,
        },
      ]}
    >
      {icon}
      {label ? (
        <Text style={[styles.label, { color: textColor, fontSize: s.fontSize }]}>
          {label}
        </Text>
      ) : null}
    </View>
  );

  return (
    /* Animated wrapper — NO overflow:hidden, so icons render correctly on Android */
    <Animated.View
      style={[
        styles.wrapper,
        {
          borderRadius: s.radius,
          shadowColor: accent,
          shadowOffset: { width: 0, height: 4 },
          shadowRadius: 12,
          elevation: 6,
          alignSelf: fullWidth ? "stretch" : "flex-start",
          borderWidth: 1,
          borderColor: border,
        },
        animStyle,
        style,
      ]}
    >
      {/* Background/blur layer — clipped independently */}
      <View
        style={[
          StyleSheet.absoluteFillObject,
          { borderRadius: s.radius, overflow: "hidden" },
        ]}
      >
        {Platform.OS !== "web" && !solid && (
          <BlurView
            intensity={colors.isDark ? 40 : 30}
            tint={colors.isDark ? "dark" : "light"}
            style={StyleSheet.absoluteFillObject}
          />
        )}
        <View style={[StyleSheet.absoluteFillObject, { backgroundColor: bg }]} />
      </View>

      {/* Touchable content — icon + label paint above the clipped layer */}
      <TouchableOpacity onPress={handlePress} activeOpacity={1} style={{ borderRadius: s.radius }}>
        {inner}
      </TouchableOpacity>
    </Animated.View>
  );
}

function hexToRgb(hex: string): string {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  return `${r}, ${g}, ${b}`;
}

const styles = StyleSheet.create({
  wrapper: {
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
  },
  inner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.2,
  },
});
