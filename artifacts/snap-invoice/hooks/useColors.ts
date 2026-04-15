import { useColorScheme } from "react-native";

import colors from "@/constants/colors";
import { useSettings } from "@/context/SettingsContext";

/**
 * Returns design tokens based on the user's chosen theme.
 * Supports: light, dark, system, midnight-gold.
 */
export function useColors() {
  const systemScheme = useColorScheme();
  const { themeMode } = useSettings();

  if (themeMode === "midnight-gold") {
    return { ...colors.midnightGold, radius: colors.radius, isDark: true, isGold: true };
  }

  const isDark =
    themeMode === "dark" || (themeMode === "system" && systemScheme === "dark");

  const palette = isDark ? colors.dark : colors.light;
  return { ...palette, radius: colors.radius, isDark, isGold: false };
}
