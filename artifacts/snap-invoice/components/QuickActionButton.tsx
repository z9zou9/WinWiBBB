import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
} from "react-native-reanimated";

import { useColors } from "@/hooks/useColors";

interface QuickActionButtonProps {
  icon: React.ReactNode;
  label: string;
  onPress: () => void;
  primary?: boolean;
  accentColor?: string;
}

export function QuickActionButton({ icon, label, onPress, primary, accentColor }: QuickActionButtonProps) {
  const colors = useColors();
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = () => {
    scale.value = withSequence(
      withSpring(0.82, { damping: 10, stiffness: 220 }),
      withSpring(1.06, { damping: 12, stiffness: 180 }),
      withSpring(1, { damping: 14 })
    );
    onPress();
  };

  const bgColor = primary
    ? colors.primary
    : accentColor
    ? accentColor + "22"
    : colors.muted;

  const iconColor = accentColor ?? colors.primary;

  return (
    <TouchableOpacity onPress={handlePress} activeOpacity={1} style={styles.container}>
      <Animated.View style={animStyle}>
        <View
          style={[
            styles.iconCircle,
            {
              backgroundColor: bgColor,
              shadowColor: primary ? colors.primary : (accentColor ?? colors.primary),
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: primary ? 0.5 : 0.3,
              shadowRadius: 10,
              elevation: primary ? 8 : 4,
              borderWidth: primary ? 0 : 1,
              borderColor: primary ? "transparent" : colors.border,
            },
          ]}
        >
          {icon}
        </View>
        <Text style={[styles.label, { color: colors.mutedForeground }]} numberOfLines={1}>
          {label}
        </Text>
      </Animated.View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    flex: 1,
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  label: {
    fontSize: 11,
    fontFamily: "Inter_500Medium",
    textAlign: "center",
  },
});
