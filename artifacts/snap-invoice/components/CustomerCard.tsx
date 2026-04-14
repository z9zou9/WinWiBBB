import { Feather } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Animated, {
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
} from "react-native-reanimated";

import { Customer } from "@/context/CustomersContext";
import { useLanguage } from "@/context/LanguageContext";
import { useColors } from "@/hooks/useColors";

interface CustomerCardProps {
  customer: Customer;
  onEdit: () => void;
  onDelete: () => void;
  index?: number;
}

const AVATAR_COLORS = ["#7C6FF7", "#34D399", "#FBBF24", "#F43F5E", "#06B6D4", "#A78BFA"];
function getAvatarColor(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash += name.charCodeAt(i);
  return AVATAR_COLORS[hash % AVATAR_COLORS.length];
}

export function CustomerCard({ customer, onEdit, onDelete, index = 0 }: CustomerCardProps) {
  const colors = useColors();
  const { isRTL } = useLanguage();
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handleLongPress = () => {
    scale.value = withSequence(
      withSpring(0.97, { damping: 12 }),
      withSpring(1, { damping: 14 })
    );
  };

  const initials = customer.name.split(" ").map((w) => w[0]).join("").substring(0, 2).toUpperCase();
  const avatarColor = getAvatarColor(customer.name);

  return (
    <Animated.View entering={FadeInDown.delay(index * 60).springify()} style={animStyle}>
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <View style={[styles.row, { flexDirection: isRTL ? "row-reverse" : "row" }]}>
          <View style={[styles.avatar, { backgroundColor: avatarColor + "22", borderColor: avatarColor + "55", borderWidth: 1.5 }]}>
            <Text style={[styles.avatarText, { color: avatarColor }]}>{initials}</Text>
          </View>
          <View style={[styles.info, { alignItems: isRTL ? "flex-end" : "flex-start" }]}>
            <Text style={[styles.name, { color: colors.foreground }]} numberOfLines={1}>
              {customer.name}
            </Text>
            <View style={[styles.tagRow, { flexDirection: isRTL ? "row-reverse" : "row" }]}>
              {customer.phone ? (
                <View style={[styles.tag, { backgroundColor: colors.secondary }]}>
                  <Feather name="phone" size={10} color={colors.mutedForeground} />
                  <Text style={[styles.tagText, { color: colors.mutedForeground }]}>{customer.phone}</Text>
                </View>
              ) : null}
              {customer.city ? (
                <View style={[styles.tag, { backgroundColor: colors.secondary }]}>
                  <Feather name="map-pin" size={10} color={colors.mutedForeground} />
                  <Text style={[styles.tagText, { color: colors.mutedForeground }]}>{customer.city}</Text>
                </View>
              ) : null}
            </View>
          </View>
          <View style={[styles.actions, { flexDirection: isRTL ? "row-reverse" : "row" }]}>
            <TouchableOpacity
              onPress={onEdit}
              style={[styles.actionBtn, { backgroundColor: colors.primary + "22", borderColor: colors.primary + "40", borderWidth: 1 }]}
            >
              <Feather name="edit-2" size={14} color={colors.primary} />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={onDelete}
              style={[styles.actionBtn, { backgroundColor: colors.destructive + "22", borderColor: colors.destructive + "40", borderWidth: 1 }]}
            >
              <Feather name="trash-2" size={14} color={colors.destructive} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 14,
    marginHorizontal: 16,
    marginBottom: 10,
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 3,
  },
  row: {
    alignItems: "center",
    gap: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: 16,
    fontFamily: "Inter_700Bold",
  },
  info: {
    flex: 1,
    gap: 6,
  },
  name: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
  tagRow: {
    alignItems: "center",
    gap: 6,
    flexWrap: "wrap",
  },
  tag: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  tagText: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
  },
  actions: {
    gap: 8,
  },
  actionBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
});
