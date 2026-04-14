import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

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
  return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`;
}

function getInitials(name: string) {
  return name.split(" ").map((w) => w[0]).join("").substring(0, 2).toUpperCase();
}

const AVATAR_COLORS = ["#1B2CC1", "#2563EB", "#0D9488", "#7C3AED", "#DC2626", "#D97706"];
function getAvatarColor(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash += name.charCodeAt(i);
  return AVATAR_COLORS[hash % AVATAR_COLORS.length];
}

export function InvoiceCard({ invoice, onPress, onDelete, index = 0 }: InvoiceCardProps) {
  const colors = useColors();
  const { isRTL } = useLanguage();

  return (
    <Animated.View entering={FadeInDown.delay(index * 70).springify()}>
      <TouchableOpacity
        style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
        onPress={onPress}
        activeOpacity={0.65}
      >
        <View style={[styles.row, { flexDirection: isRTL ? "row-reverse" : "row" }]}>
          <View style={[styles.avatar, { backgroundColor: getAvatarColor(invoice.customerName) }]}>
            <Text style={styles.avatarText}>{getInitials(invoice.customerName)}</Text>
          </View>
          <View style={[styles.info, { alignItems: isRTL ? "flex-end" : "flex-start" }]}>
            <Text style={[styles.customerName, { color: colors.foreground }]} numberOfLines={1}>
              {invoice.customerName}
            </Text>
            <View style={[styles.badgeRow, { flexDirection: isRTL ? "row-reverse" : "row" }]}>
              <View style={[styles.badge, { backgroundColor: colors.secondary }]}>
                <Text style={[styles.badgeText, { color: colors.primary }]}>{invoice.invoiceNumber}</Text>
              </View>
              <Text style={[styles.dateText, { color: colors.mutedForeground }]}>
                {invoice.items.length} article{invoice.items.length > 1 ? "s" : ""}
              </Text>
            </View>
          </View>
          <View style={{ alignItems: "flex-end", gap: 4 }}>
            <Text style={[styles.amount, { color: colors.foreground }]}>
              {invoice.total.toFixed(0)} {invoice.currency}
            </Text>
            <Text style={[styles.dateText, { color: colors.mutedForeground }]}>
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
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: "#fff",
    fontSize: 15,
    fontFamily: "Inter_700Bold",
  },
  info: {
    flex: 1,
    gap: 4,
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
  dateText: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
  },
  amount: {
    fontSize: 15,
    fontFamily: "Inter_700Bold",
  },
});
