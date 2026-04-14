import { useColorScheme } from "react-native";

import colors from "@/constants/colors";
import { useSettings } from "@/context/SettingsContext";

/**
 * Returns design tokens based on the user's chosen theme.
 * Default is light. Dark is opt-in from Settings.
 */
export function useColors() {
  const systemScheme = useColorScheme();
  const { themeMode } = useSettings();

  const isDark =
    themeMode === "dark" || (themeMode === "system" && systemScheme === "dark");

  const palette = isDark ? colors.dark : colors.light;
  return { ...palette, radius: colors.radius, isDark };
}
