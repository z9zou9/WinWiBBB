import { useFocusEffect } from "expo-router";
import React, { useCallback } from "react";
import { StyleSheet } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  Easing,
} from "react-native-reanimated";

interface ScreenTransitionProps {
  children: React.ReactNode;
  style?: object;
}

export function ScreenTransition({ children, style }: ScreenTransitionProps) {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(18);

  useFocusEffect(
    useCallback(() => {
      opacity.value = 0;
      translateY.value = 18;
      opacity.value = withTiming(1, { duration: 260, easing: Easing.out(Easing.quad) });
      translateY.value = withTiming(0, { duration: 300, easing: Easing.out(Easing.cubic) });
    }, [])
  );

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View style={[styles.fill, animatedStyle, style]}>
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  fill: {
    flex: 1,
  },
});
