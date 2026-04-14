import { MaterialCommunityIcons, Ionicons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import React from "react";
import {
  Platform,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useColors } from "@/hooks/useColors";

const ICONS: Record<string, { active: React.ComponentProps<typeof Ionicons>["name"]; inactive: React.ComponentProps<typeof Ionicons>["name"] }> = {
  index:     { active: "home",     inactive: "home-outline" },
  customers: { active: "people",   inactive: "people-outline" },
  invoices:  { active: "receipt",  inactive: "receipt-outline" },
  products:  { active: "cube",     inactive: "cube-outline" },
  settings:  { active: "settings", inactive: "settings-outline" },
};

function TabButton({
  route,
  isFocused,
  onPress,
  onLongPress,
}: {
  route: { name: string; key: string };
  isFocused: boolean;
  onPress: () => void;
  onLongPress: () => void;
}) {
  const colors = useColors();
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = () => {
    scale.value = withSequence(
      withSpring(0.78, { damping: 10, stiffness: 250 }),
      withSpring(1.08, { damping: 12, stiffness: 180 }),
      withSpring(1, { damping: 15 })
    );
    onPress();
  };

  const isCenter = route.name === "invoices";

  if (isCenter) {
    return (
      <View style={styles.centerWrapper}>
        <TouchableOpacity onPress={handlePress} onLongPress={onLongPress} activeOpacity={1} style={styles.centerTouchable}>
          {/* Outer glass ring */}
          <Animated.View
            style={[
              animStyle,
              styles.centerOuter,
              {
                backgroundColor: `rgba(124,111,247,${colors.isDark ? "0.22" : "0.18"})`,
                borderColor: `rgba(124,111,247,${colors.isDark ? "0.45" : "0.35"})`,
              },
            ]}
          >
            {/* Inner solid button */}
            <View style={[styles.centerBtn, { backgroundColor: colors.primary }]}>
              <Ionicons name="receipt" size={22} color="#fff" />
            </View>
          </Animated.View>
        </TouchableOpacity>
      </View>
    );
  }

  const icons = ICONS[route.name] ?? { active: "ellipse", inactive: "ellipse-outline" };

  return (
    <TouchableOpacity onPress={handlePress} onLongPress={onLongPress} activeOpacity={1} style={styles.tabBtn}>
      <Animated.View style={[animStyle, styles.tabIconWrap]}>
        {isFocused ? (
          <View style={[styles.activeIndicator, { backgroundColor: colors.primary + "30" }]}>
            <Ionicons name={icons.active} size={22} color={colors.primary} />
          </View>
        ) : (
          <Ionicons name={icons.inactive} size={22} color={colors.mutedForeground} />
        )}
      </Animated.View>
    </TouchableOpacity>
  );
}

export function FloatingTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const bottomOffset = Math.max(insets.bottom, 16);

  const tabBarContent = (
    <View style={styles.inner}>
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;
        const onPress = () => {
          const event = navigation.emit({ type: "tabPress", target: route.key, canPreventDefault: true });
          if (!isFocused && !event.defaultPrevented) navigation.navigate(route.name);
        };
        const onLongPress = () => navigation.emit({ type: "tabLongPress", target: route.key });
        return (
          <TabButton key={route.key} route={route} isFocused={isFocused} onPress={onPress} onLongPress={onLongPress} />
        );
      })}
    </View>
  );

  const barBg = colors.isDark ? "rgba(13,15,28,0.75)" : "rgba(255,255,255,0.82)";
  const barBorder = colors.isDark ? "rgba(124,111,247,0.22)" : "rgba(124,111,247,0.18)";
  const blurTint = colors.isDark ? "dark" : "light";

  if (Platform.OS === "web") {
    return (
      <View
        style={[
          styles.floatingBar,
          {
            bottom: bottomOffset + 8,
            // @ts-ignore
            backdropFilter: "blur(28px)",
            WebkitBackdropFilter: "blur(28px)",
            backgroundColor: barBg,
            borderColor: barBorder,
          },
        ]}
      >
        {tabBarContent}
      </View>
    );
  }

  return (
    <View style={[styles.floatingBar, { bottom: bottomOffset + 8, borderColor: barBorder }]}>
      <BlurView intensity={60} tint={blurTint} style={StyleSheet.absoluteFillObject} />
      <View style={[StyleSheet.absoluteFillObject, { backgroundColor: barBg, borderRadius: 28 }]} />
      {tabBarContent}
    </View>
  );
}

const styles = StyleSheet.create({
  floatingBar: {
    position: "absolute",
    left: 20,
    right: 20,
    height: 68,
    borderRadius: 28,
    overflow: "hidden",
    borderWidth: 1,
    shadowColor: "#7C6FF7",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 24,
    elevation: 16,
  },
  inner: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
  },
  tabBtn: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    height: "100%",
  },
  tabIconWrap: {
    alignItems: "center",
    justifyContent: "center",
  },
  activeIndicator: {
    width: 46,
    height: 36,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  centerWrapper: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  centerTouchable: {
    alignItems: "center",
    justifyContent: "center",
  },
  centerOuter: {
    width: 66,
    height: 66,
    borderRadius: 22,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 28,
    shadowColor: "#7C6FF7",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.45,
    shadowRadius: 18,
    elevation: 12,
  },
  centerBtn: {
    width: 50,
    height: 50,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
});
