import { Feather } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

import { Customer } from "@/context/CustomersContext";
import { useLanguage } from "@/context/LanguageContext";
import { useColors } from "@/hooks/useColors";

interface CustomerCardProps {
  customer: Customer;
  onEdit: () => void;
  onDelete: () => void;
  index?: number;
}

const AVATAR_COLORS = ["#1B2CC1", "#2563EB", "#0D9488", "#7C3AED", "#DC2626", "#D97706"];
function getAvatarColor(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash += name.charCodeAt(i);
  return AVATAR_COLORS[hash % AVATAR_COLORS.length];
}

export function CustomerCard({ customer, onEdit, onDelete, index = 0 }: CustomerCardProps) {
  const colors = useColors();
  const { isRTL } = useLanguage();

  const initials = customer.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();

  const avatarColor = getAvatarColor(customer.name);

  return (
    <Animated.View entering={FadeInDown.delay(index * 70).springify()}>
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <View style={[styles.row, { flexDirection: isRTL ? "row-reverse" : "row" }]}>
          <View style={[styles.avatar, { backgroundColor: avatarColor }]}>
            <Text style={styles.avatarText}>{initials}</Text>
          </View>
          <View style={[styles.info, { alignItems: isRTL ? "flex-end" : "flex-start" }]}>
            <Text style={[styles.name, { color: colors.foreground }]} numberOfLines={1}>
              {customer.name}
            </Text>
            <View style={[styles.tagRow, { flexDirection: isRTL ? "row-reverse" : "row" }]}>
              {customer.phone ? (
                <Text style={[styles.tag, { color: colors.mutedForeground }]} numberOfLines={1}>
                  {customer.phone}
                </Text>
              ) : null}
              {customer.city ? (
                <>
                  <View style={[styles.dot, { backgroundColor: colors.mutedForeground }]} />
                  <Text style={[styles.tag, { color: colors.mutedForeground }]} numberOfLines={1}>
                    {customer.city}
                  </Text>
                </>
              ) : null}
            </View>
          </View>
          <View style={[styles.actions, { flexDirection: isRTL ? "row-reverse" : "row" }]}>
            <TouchableOpacity
              onPress={onEdit}
              style={[styles.actionBtn, { backgroundColor: colors.secondary }]}
            >
              <Feather name="edit-2" size={15} color={colors.primary} />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={onDelete}
              style={[styles.actionBtn, { backgroundColor: colors.destructive + "15" }]}
            >
              <Feather name="trash-2" size={15} color={colors.destructive} />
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
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  row: {
    alignItems: "center",
    gap: 12,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: "#fff",
    fontSize: 16,
    fontFamily: "Inter_700Bold",
  },
  info: {
    flex: 1,
    gap: 4,
  },
  name: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
  tagRow: {
    alignItems: "center",
    gap: 6,
  },
  tag: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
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
