import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Animated, {
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
} from "react-native-reanimated";

import { Invoice } from "@/context/InvoicesContext";
import { useLanguage } from "@/context/LanguageContext";
import { useColors } from "@/hooks/useColors";

interface InvoiceCardProps {
  invoice: Invoice;
  onPress: () => void;
  onDelete?: () => void;
  index?: number;
}

function formatDate(isoDate: string) {
  const d = new Date(isoDate);
  const now = new Date();
  const diff = Math.floor((now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24));
  if (diff === 0) return "Aujourd'hui";
  if (diff === 1) return "Hier";
  return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}`;
}

function getInitials(name: string) {
  return name.split(" ").map((w) => w[0]).join("").substring(0, 2).toUpperCase();
}

const AVATAR_COLORS = ["#7C6FF7", "#34D399", "#FBBF24", "#F43F5E", "#06B6D4", "#A78BFA"];
function getAvatarColor(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash += name.charCodeAt(i);
  return AVATAR_COLORS[hash % AVATAR_COLORS.length];
}

export function InvoiceCard({ invoice, onPress, onDelete, index = 0 }: InvoiceCardProps) {
  const colors = useColors();
  const { isRTL } = useLanguage();
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = () => {
    scale.value = withSequence(
      withSpring(0.96, { damping: 12, stiffness: 200 }),
      withSpring(1, { damping: 14 })
    );
    onPress();
  };

  const avatarColor = getAvatarColor(invoice.customerName);

  return (
    <Animated.View entering={FadeInDown.delay(index * 60).springify()} style={animStyle}>
      <TouchableOpacity
        style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
        onPress={handlePress}
        activeOpacity={1}
      >
        {/* Left accent bar */}
        <View style={[styles.accentBar, { backgroundColor: avatarColor }]} />

        <View style={[styles.row, { flexDirection: isRTL ? "row-reverse" : "row" }]}>
          <View style={[styles.avatar, { backgroundColor: avatarColor + "22", borderColor: avatarColor + "44", borderWidth: 1 }]}>
            <Text style={[styles.avatarText, { color: avatarColor }]}>{getInitials(invoice.customerName)}</Text>
          </View>
          <View style={[styles.info, { alignItems: isRTL ? "flex-end" : "flex-start" }]}>
            <Text style={[styles.customerName, { color: colors.foreground }]} numberOfLines={1}>
              {invoice.customerName}
            </Text>
            <View style={[styles.badgeRow, { flexDirection: isRTL ? "row-reverse" : "row" }]}>
              <View style={[styles.badge, { backgroundColor: colors.secondary }]}>
                <Text style={[styles.badgeText, { color: colors.secondaryForeground }]}>{invoice.invoiceNumber}</Text>
              </View>
              <Text style={[styles.subText, { color: colors.mutedForeground }]}>
                {invoice.items.length} article{invoice.items.length > 1 ? "s" : ""}
              </Text>
            </View>
          </View>
          <View style={{ alignItems: "flex-end", gap: 4 }}>
            <Text style={[styles.amount, { color: colors.foreground }]}>
              {invoice.total.toFixed(0)} {invoice.currency}
            </Text>
            <Text style={[styles.subText, { color: colors.mutedForeground }]}>
              {formatDate(invoice.createdAt)}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={14} color={colors.mutedForeground} />
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    marginHorizontal: 16,
    marginBottom: 10,
    borderWidth: 1,
    flexDirection: "row",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  accentBar: {
    width: 3,
    borderTopLeftRadius: 16,
    borderBottomLeftRadius: 16,
  },
  row: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 14,
    gap: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: 15,
    fontFamily: "Inter_700Bold",
  },
  info: {
    flex: 1,
    gap: 5,
  },
  customerName: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
  badgeRow: {
    alignItems: "center",
    gap: 8,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  badgeText: {
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.3,
  },
  subText: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
  },
  amount: {
    fontSize: 15,
    fontFamily: "Inter_700Bold",
  },
});
