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
  return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
}

export function InvoiceCard({ invoice, onPress, onDelete, index = 0 }: InvoiceCardProps) {
  const colors = useColors();
  const { isRTL } = useLanguage();

  return (
    <Animated.View entering={FadeInDown.delay(index * 80).springify()}>
      <TouchableOpacity
        style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
        onPress={onPress}
        activeOpacity={0.7}
      >
        <View style={[styles.row, { flexDirection: isRTL ? "row-reverse" : "row" }]}>
          <View style={[styles.iconBox, { backgroundColor: colors.primary + "18" }]}>
            <Ionicons name="receipt-outline" size={22} color={colors.primary} />
          </View>
          <View style={[styles.info, { alignItems: isRTL ? "flex-end" : "flex-start" }]}>
            <Text style={[styles.invoiceNumber, { color: colors.primary }]}>{invoice.invoiceNumber}</Text>
            <Text style={[styles.customerName, { color: colors.foreground }]} numberOfLines={1}>
              {invoice.customerName}
            </Text>
            <Text style={[styles.date, { color: colors.mutedForeground }]}>{formatDate(invoice.createdAt)}</Text>
          </View>
          <View style={styles.right}>
            <Text style={[styles.amount, { color: colors.foreground }]}>
              {invoice.total.toFixed(0)} {invoice.currency}
            </Text>
            <Text style={[styles.itemCount, { color: colors.mutedForeground }]}>
              {invoice.items.length} articles
            </Text>
          </View>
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
  },
  row: {
    alignItems: "center",
    gap: 12,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  info: {
    flex: 1,
    gap: 2,
  },
  invoiceNumber: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
  },
  customerName: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
  date: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
  },
  right: {
    alignItems: "flex-end",
    gap: 2,
  },
  amount: {
    fontSize: 16,
    fontFamily: "Inter_700Bold",
  },
  itemCount: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
  },
});
