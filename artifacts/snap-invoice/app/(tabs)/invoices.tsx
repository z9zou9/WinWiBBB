import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import Animated, { FadeInDown } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ScreenTransition } from "@/components/ScreenTransition";

import { DeleteConfirmSheet } from "@/components/DeleteConfirmSheet";
import { GlassButton } from "@/components/GlassButton";
import { InvoiceCard } from "@/components/InvoiceCard";
import { useInvoices } from "@/context/InvoicesContext";
import { useLanguage } from "@/context/LanguageContext";
import { useSettings } from "@/context/SettingsContext";
import { useColors } from "@/hooks/useColors";

export default function InvoicesScreen() {
  const colors = useColors();
  const { t, isRTL } = useLanguage();
  const { invoices, deleteInvoice, totalRevenue } = useInvoices();
  const { currency } = useSettings();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);

  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;

  const filtered = invoices.filter(
    (inv) =>
      inv.customerName.toLowerCase().includes(search.toLowerCase()) ||
      inv.invoiceNumber.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = async () => {
    if (!deleteTarget) return;
    await deleteInvoice(deleteTarget);
    setDeleteTarget(null);
  };

  return (
    <ScreenTransition>
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.border, paddingTop: topPad + 8 }]}>
        <View style={[styles.headerRow, { flexDirection: isRTL ? "row-reverse" : "row" }]}>
          <View>
            <Text style={[styles.headerLabel, { color: colors.mutedForeground }]}>
              {invoices.length} {t.totalInvoices}
            </Text>
            <Text style={[styles.title, { color: colors.foreground }]}>{t.invoices}</Text>
          </View>
          <GlassButton
            icon={<Ionicons name="add" size={20} color={colors.primary} />}
            onPress={() => router.push("/create-invoice")}
            accentColor={colors.primary}
            size="sm"
            style={{ width: 44, height: 44, alignItems: "center", justifyContent: "center" }}
          />
        </View>

        {/* Revenue summary bar */}
        {invoices.length > 0 && (
          <View
            style={[styles.revenueSummary, { backgroundColor: colors.secondary, borderColor: colors.primary + "30" }]}
          >
            <View>
              <Text style={[styles.revenueSummaryLabel, { color: colors.primary }]}>
                {t.totalRevenue}
              </Text>
              <Text style={[styles.revenueSummaryValue, { color: colors.primary }]}>
                {totalRevenue.toFixed(0)} {currency}
              </Text>
            </View>
            <Ionicons name="trending-up" size={28} color={colors.primary + "60"} />
          </View>
        )}

        <View style={[styles.searchRow, { backgroundColor: colors.muted, borderColor: colors.border }]}>
          <Ionicons name="search-outline" size={16} color={colors.mutedForeground} />
          <TextInput
            style={[styles.searchInput, { color: colors.foreground, textAlign: isRTL ? "right" : "left" }]}
            placeholder={t.search}
            placeholderTextColor={colors.mutedForeground}
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch("")}>
              <Ionicons name="close-circle" size={16} color={colors.mutedForeground} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView
        contentContainerStyle={[styles.list, { paddingBottom: Platform.OS === "web" ? 120 : 120 }]}
        showsVerticalScrollIndicator={false}
      >
        {filtered.length === 0 ? (
          <Animated.View entering={FadeInDown.duration(280)} style={styles.emptyState}>
            <View style={[styles.emptyIcon, { backgroundColor: colors.secondary }]}>
              <Ionicons name="receipt-outline" size={32} color={colors.primary} />
            </View>
            <Text style={[styles.emptyTitle, { color: colors.foreground }]}>
              {invoices.length === 0 ? t.noInvoicesYet : "Aucun résultat"}
            </Text>
            {invoices.length === 0 && (
              <TouchableOpacity
                style={[styles.emptyBtn, { backgroundColor: colors.primary }]}
                onPress={() => router.push("/create-invoice")}
              >
                <Text style={styles.emptyBtnText}>{t.createInvoice}</Text>
              </TouchableOpacity>
            )}
          </Animated.View>
        ) : (
          filtered.map((invoice, i) => (
            <InvoiceCard
              key={invoice.id}
              invoice={invoice}
              index={i}
              onPress={() => router.push({ pathname: "/invoice-preview", params: { id: invoice.id } })}
              onDelete={() => setDeleteTarget(invoice.id)}
            />
          ))
        )}
      </ScrollView>

      <DeleteConfirmSheet
        visible={deleteTarget !== null}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </View>
    </ScreenTransition>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    gap: 12,
  },
  headerRow: {
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerLabel: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  title: {
    fontSize: 24,
    fontFamily: "Inter_700Bold",
  },
  addBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#7C6FF7",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  revenueSummary: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  revenueSummaryLabel: {
    fontSize: 11,
    fontFamily: "Inter_500Medium",
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: 2,
  },
  revenueSummaryValue: {
    fontSize: 20,
    fontFamily: "Inter_700Bold",
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    padding: 0,
  },
  list: {
    paddingTop: 16,
  },
  emptyState: {
    alignItems: "center",
    paddingTop: 80,
    gap: 14,
  },
  emptyIcon: {
    width: 72,
    height: 72,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  emptyTitle: {
    fontSize: 17,
    fontFamily: "Inter_600SemiBold",
  },
  emptyBtn: {
    marginTop: 4,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
  },
  emptyBtnText: {
    color: "#fff",
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
});
