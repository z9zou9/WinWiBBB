import { Ionicons } from "@expo/vector-icons";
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
import { useSettings } from "@/context/SettingsContext";

const MIDNIGHT_GOLD = "#fde68a";
const MIDNIGHT_GOLD_DIM = "rgba(253,230,138,0.3)";
const MIDNIGHT_BG = "rgba(8,10,24,0.93)";

const ICONS: Record<string, { active: React.ComponentProps<typeof Ionicons>["name"]; inactive: React.ComponentProps<typeof Ionicons>["name"] }> = {
  index:     { active: "home",     inactive: "home-outline" },
  customers: { active: "people",   inactive: "people-outline" },
  invoices:  { active: "receipt",  inactive: "receipt-outline" },
  products:  { active: "cube",     inactive: "cube-outline" },
  settings:  { active: "settings", inactive: "settings-outline" },
};

const GOLD = "#fbbf24";
const GOLD_DARK = "#d97706";
const GOLD_DIM = "rgba(251,191,36,0.22)";
const NEURO_BG = "#e8eaef";
const NEURO_SHADOW_DARK = "rgba(163,167,185,0.7)";
const NEURO_SHADOW_LIGHT = "rgba(255,255,255,0.95)";

function LiquidGoldButton({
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
  const scale = useSharedValue(1);
  const animStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  const handlePress = () => {
    scale.value = withSequence(
      withSpring(0.78, { damping: 10, stiffness: 250 }),
      withSpring(1.1,  { damping: 12, stiffness: 180 }),
      withSpring(1,    { damping: 15 })
    );
    onPress();
  };

  const isCenter = route.name === "invoices";

  if (isCenter) {
    return (
      <View style={styles.centerWrapper}>
        <TouchableOpacity onPress={handlePress} onLongPress={onLongPress} activeOpacity={1} style={styles.centerTouchable}>
          <Animated.View style={[animStyle, styles.goldCenterOuter]}>
            <View style={[
              styles.goldCenterBtn,
              {
                backgroundColor: isFocused ? GOLD : "rgba(251,191,36,0.12)",
                shadowColor: GOLD,
                shadowOpacity: isFocused ? 0.7 : 0.15,
                shadowRadius: isFocused ? 18 : 6,
                shadowOffset: { width: 0, height: 4 },
                elevation: isFocused ? 14 : 4,
              },
            ]}>
              <Ionicons name="receipt" size={22} color={isFocused ? "#1a1508" : GOLD} />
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
          <View style={styles.goldActiveIndicator}>
            <Ionicons name={icons.active} size={21} color={GOLD} />
          </View>
        ) : (
          <Ionicons name={icons.inactive} size={21} color="rgba(255,255,255,0.28)" />
        )}
      </Animated.View>
    </TouchableOpacity>
  );
}

function NeumorphicButton({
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
  const animStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  const handlePress = () => {
    scale.value = withSequence(
      withSpring(0.82, { damping: 10, stiffness: 250 }),
      withSpring(1.06, { damping: 12, stiffness: 180 }),
      withSpring(1,    { damping: 15 })
    );
    onPress();
  };

  const isCenter = route.name === "invoices";

  if (isCenter) {
    return (
      <View style={styles.centerWrapper}>
        <TouchableOpacity onPress={handlePress} onLongPress={onLongPress} activeOpacity={1} style={styles.centerTouchable}>
          <Animated.View
            style={[
              animStyle,
              styles.neuroCenterBtn,
              {
                backgroundColor: NEURO_BG,
                shadowColor: isFocused ? colors.primary : NEURO_SHADOW_DARK,
                shadowOpacity: isFocused ? 0.5 : 0.55,
                shadowRadius: isFocused ? 16 : 12,
                shadowOffset: { width: isFocused ? 0 : 5, height: isFocused ? 0 : 5 },
                elevation: isFocused ? 12 : 6,
                borderColor: isFocused ? `${colors.primary}44` : "rgba(255,255,255,0.6)",
              },
            ]}
          >
            <Ionicons name="receipt" size={22} color={isFocused ? colors.primary : "#adb5c4"} />
          </Animated.View>
        </TouchableOpacity>
      </View>
    );
  }

  const icons = ICONS[route.name] ?? { active: "ellipse", inactive: "ellipse-outline" };

  return (
    <TouchableOpacity onPress={handlePress} onLongPress={onLongPress} activeOpacity={1} style={styles.tabBtn}>
      <Animated.View style={[animStyle, styles.tabIconWrap]}>
        <View
          style={[
            styles.neuroIconWrap,
            {
              backgroundColor: NEURO_BG,
              shadowColor: isFocused ? NEURO_SHADOW_DARK : NEURO_SHADOW_DARK,
              shadowOpacity: isFocused ? 0.45 : 0.4,
              shadowRadius: isFocused ? 6 : 8,
              shadowOffset: { width: isFocused ? 2 : 4, height: isFocused ? 2 : 4 },
              elevation: isFocused ? 1 : 4,
            },
          ]}
        >
          <Ionicons
            name={isFocused ? icons.active : icons.inactive}
            size={20}
            color={isFocused ? colors.primary : "#adb5c4"}
          />
        </View>
      </Animated.View>
    </TouchableOpacity>
  );
}

function MidnightGoldButton({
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
  const scale = useSharedValue(1);
  const animStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  const handlePress = () => {
    scale.value = withSequence(
      withSpring(0.78, { damping: 10, stiffness: 250 }),
      withSpring(1.1,  { damping: 12, stiffness: 180 }),
      withSpring(1,    { damping: 15 })
    );
    onPress();
  };

  const isCenter = route.name === "invoices";

  if (isCenter) {
    return (
      <View style={styles.centerWrapper}>
        <TouchableOpacity onPress={handlePress} onLongPress={onLongPress} activeOpacity={1} style={styles.centerTouchable}>
          <Animated.View style={[animStyle, styles.goldCenterOuter]}>
            <View style={[
              styles.goldCenterBtn,
              {
                backgroundColor: isFocused ? MIDNIGHT_GOLD : "rgba(253,230,138,0.1)",
                borderColor: "rgba(253,230,138,0.5)",
                shadowColor: MIDNIGHT_GOLD,
                shadowOpacity: isFocused ? 0.6 : 0.1,
                shadowRadius: isFocused ? 18 : 4,
                shadowOffset: { width: 0, height: 4 },
                elevation: isFocused ? 14 : 3,
              },
            ]}>
              <Ionicons name="receipt" size={22} color={isFocused ? "#05060f" : MIDNIGHT_GOLD} />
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
          <View style={[styles.goldActiveIndicator, { backgroundColor: "rgba(253,230,138,0.12)" }]}>
            <Ionicons name={icons.active} size={21} color={MIDNIGHT_GOLD} />
          </View>
        ) : (
          <Ionicons name={icons.inactive} size={21} color="rgba(200,210,255,0.3)" />
        )}
      </Animated.View>
    </TouchableOpacity>
  );
}

export function FloatingTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const colors = useColors();
  const { tabBarStyle } = useSettings();
  const insets = useSafeAreaInsets();
  const bottomOffset = Math.max(insets.bottom, 16);

  const isGoldTheme = (colors as any).isGold === true;
  const isGold = !isGoldTheme && tabBarStyle === "liquid-gold";
  const isNeuro = !isGoldTheme && tabBarStyle === "neumorphic";

  const routeButtons = state.routes.map((route, index) => {
    const isFocused = state.index === index;
    const onPress = () => {
      const event = navigation.emit({ type: "tabPress", target: route.key, canPreventDefault: true });
      if (!isFocused && !event.defaultPrevented) navigation.navigate(route.name);
    };
    const onLongPress = () => navigation.emit({ type: "tabLongPress", target: route.key });

    if (isGoldTheme) {
      return <MidnightGoldButton key={route.key} route={route} isFocused={isFocused} onPress={onPress} onLongPress={onLongPress} />;
    }
    if (isGold) {
      return <LiquidGoldButton key={route.key} route={route} isFocused={isFocused} onPress={onPress} onLongPress={onLongPress} />;
    }
    return <NeumorphicButton key={route.key} route={route} isFocused={isFocused} onPress={onPress} onLongPress={onLongPress} />;
  });

  const tabBarContent = <View style={styles.inner}>{routeButtons}</View>;

  // ── MIDNIGHT GOLD THEME ───────────────────────────────────────────────────
  if (isGoldTheme) {
    if (Platform.OS === "web") {
      return (
        <View style={[styles.floatingBarBase, {
          bottom: bottomOffset + 8,
          backgroundColor: MIDNIGHT_BG,
          borderColor: "rgba(253,230,138,0.2)",
          borderWidth: 1,
          shadowColor: "#6366f1",
          shadowOpacity: 0.3,
          shadowRadius: 24,
          // @ts-ignore
          backdropFilter: "blur(28px)",
          WebkitBackdropFilter: "blur(28px)",
        }]}>
          <View style={styles.goldShimmerLine} />
          {tabBarContent}
        </View>
      );
    }
    return (
      <View style={[styles.floatingBarBase, {
        bottom: bottomOffset + 8,
        borderColor: "rgba(253,230,138,0.2)",
        borderWidth: 1,
        shadowColor: "#6366f1",
        shadowOpacity: 0.35,
        shadowRadius: 28,
        shadowOffset: { width: 0, height: 8 },
        elevation: 18,
      }]}>
        {/* Background clipped independently — icons paint freely above */}
        <View style={styles.bgClip}>
          <BlurView intensity={60} tint="dark" style={StyleSheet.absoluteFillObject} />
          <View style={[StyleSheet.absoluteFillObject, { backgroundColor: MIDNIGHT_BG }]} />
        </View>
        <View style={styles.goldShimmerLine} />
        {tabBarContent}
      </View>
    );
  }

  // ── LIQUID GOLD ──────────────────────────────────────────────────────────
  if (isGold) {
    const goldBarBg   = "rgba(18,14,6,0.93)";
    const goldBorder  = "rgba(251,191,36,0.55)";

    if (Platform.OS === "web") {
      return (
        <View
          style={[styles.floatingBarBase, {
            bottom: bottomOffset + 8,
            backgroundColor: goldBarBg,
            borderColor: goldBorder,
            borderWidth: 1.2,
            shadowColor: GOLD,
            shadowOpacity: 0.3,
            shadowRadius: 24,
            // @ts-ignore
            backdropFilter: "blur(28px)",
            WebkitBackdropFilter: "blur(28px)",
          }]}
        >
          <View style={styles.goldShimmerLine} />
          {tabBarContent}
        </View>
      );
    }

    return (
      <View
        style={[styles.floatingBarBase, {
          bottom: bottomOffset + 8,
          borderColor: goldBorder,
          borderWidth: 1.2,
          shadowColor: GOLD,
          shadowOpacity: 0.35,
          shadowRadius: 24,
          shadowOffset: { width: 0, height: 8 },
          elevation: 18,
        }]}
      >
        {/* Background clipped independently — icons paint freely above */}
        <View style={styles.bgClip}>
          <BlurView intensity={55} tint="dark" style={StyleSheet.absoluteFillObject} />
          <View style={[StyleSheet.absoluteFillObject, { backgroundColor: goldBarBg }]} />
        </View>
        <View style={styles.goldShimmerLine} />
        {tabBarContent}
      </View>
    );
  }

  // ── NEUMORPHIC ────────────────────────────────────────────────────────────
  if (Platform.OS === "web") {
    return (
      <View
        style={[styles.floatingBarBase, {
          bottom: bottomOffset + 8,
          backgroundColor: NEURO_BG,
          borderColor: "rgba(255,255,255,0.7)",
          borderWidth: 1,
          shadowColor: NEURO_SHADOW_DARK,
          shadowOpacity: 0.55,
          shadowRadius: 24,
          // @ts-ignore
          boxShadow: "8px 8px 24px rgba(163,167,185,0.55), -6px -6px 18px rgba(255,255,255,0.9)",
        }]}
      >
        {tabBarContent}
      </View>
    );
  }

  return (
    <View
      style={[styles.floatingBarBase, {
        bottom: bottomOffset + 8,
        backgroundColor: NEURO_BG,
        borderColor: "rgba(255,255,255,0.65)",
        borderWidth: 1,
        shadowColor: NEURO_SHADOW_DARK,
        shadowOpacity: 0.45,
        shadowRadius: 20,
        shadowOffset: { width: 6, height: 6 },
        elevation: 10,
      }]}
    >
      {tabBarContent}
    </View>
  );
}

const styles = StyleSheet.create({
  floatingBarBase: {
    position: "absolute",
    left: 20,
    right: 20,
    height: 68,
    borderRadius: 28,
    /* NO overflow:hidden here — it clips Ionicons glyphs on Android.
       BlurView + background are clipped by their own inner wrapper. */
  },
  bgClip: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 28,
    overflow: "hidden",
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
  // Gold style
  goldActiveIndicator: {
    width: 46,
    height: 34,
    borderRadius: 11,
    backgroundColor: "rgba(251,191,36,0.15)",
    alignItems: "center",
    justifyContent: "center",
  },
  goldCenterOuter: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 28,
  },
  goldCenterBtn: {
    width: 54,
    height: 54,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderColor: "rgba(251,191,36,0.6)",
  },
  goldShimmerLine: {
    position: "absolute",
    top: 0,
    left: "15%",
    right: "15%",
    height: 1,
    backgroundColor: "rgba(251,191,36,0.5)",
    borderRadius: 1,
  },
  // Neumorphic style
  neuroCenterBtn: {
    width: 54,
    height: 54,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 28,
    borderWidth: 1,
  },
  neuroIconWrap: {
    width: 46,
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
});
