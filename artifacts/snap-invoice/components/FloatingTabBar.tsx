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
  index:     { active: "home",          inactive: "home-outline" },
  customers: { active: "people",        inactive: "people-outline" },
  invoices:  { active: "receipt",       inactive: "receipt-outline" },
  products:  { active: "cube",          inactive: "cube-outline" },
  settings:  { active: "settings",      inactive: "settings-outline" },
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
      withSpring(0.82, { damping: 12, stiffness: 200 }),
      withSpring(1, { damping: 14, stiffness: 180 })
    );
    onPress();
  };

  const isCenter = route.name === "invoices";

  if (isCenter) {
    return (
      <View style={styles.centerWrapper}>
        <TouchableOpacity
          onPress={handlePress}
          onLongPress={onLongPress}
          activeOpacity={1}
          style={styles.centerTouchable}
        >
          <Animated.View
            style={[
              animStyle,
              styles.centerBtn,
              { backgroundColor: colors.primary },
            ]}
          >
            <Ionicons name="receipt" size={24} color="#fff" />
          </Animated.View>
        </TouchableOpacity>
      </View>
    );
  }

  const icons = ICONS[route.name] ?? { active: "ellipse", inactive: "ellipse-outline" };

  return (
    <TouchableOpacity
      onPress={handlePress}
      onLongPress={onLongPress}
      activeOpacity={1}
      style={styles.tabBtn}
    >
      <Animated.View style={animStyle}>
        {isFocused ? (
          <View style={[styles.activeIndicator, { backgroundColor: colors.secondary }]}>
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
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };
        const onLongPress = () => {
          navigation.emit({ type: "tabLongPress", target: route.key });
        };

        return (
          <TabButton
            key={route.key}
            route={route}
            isFocused={isFocused}
            onPress={onPress}
            onLongPress={onLongPress}
          />
        );
      })}
    </View>
  );

  if (Platform.OS === "web") {
    return (
      <View
        style={[
          styles.floatingBar,
          {
            bottom: bottomOffset + 8,
            // @ts-ignore - web-only style
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            backgroundColor: "rgba(255,255,255,0.82)",
            borderColor: "rgba(255,255,255,0.6)",
          },
        ]}
      >
        {tabBarContent}
      </View>
    );
  }

  return (
    <View style={[styles.floatingBar, { bottom: bottomOffset + 8 }]}>
      <BlurView
        intensity={80}
        tint="light"
        style={StyleSheet.absoluteFillObject}
      />
      <View
        style={[
          StyleSheet.absoluteFillObject,
          styles.glassOverlay,
          { backgroundColor: "rgba(255,255,255,0.72)", borderColor: "rgba(255,255,255,0.6)" },
        ]}
      />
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
    shadowColor: "#1B2CC1",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 16,
  },
  glassOverlay: {
    borderRadius: 28,
    borderWidth: 1,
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
  activeIndicator: {
    width: 44,
    height: 34,
    borderRadius: 11,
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
  centerBtn: {
    width: 54,
    height: 54,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 28,
    shadowColor: "#1B2CC1",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.45,
    shadowRadius: 14,
    elevation: 10,
  },
});
