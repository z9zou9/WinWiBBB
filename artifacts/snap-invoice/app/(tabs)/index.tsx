import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { InvoiceCard } from "@/components/InvoiceCard";
import { StatCard } from "@/components/StatCard";
import { useCustomers } from "@/context/CustomersContext";
import { useInvoices } from "@/context/InvoicesContext";
import { useLanguage } from "@/context/LanguageContext";
import { useProducts } from "@/context/ProductsContext";
import { useSettings } from "@/context/SettingsContext";
import { useColors } from "@/hooks/useColors";

export default function DashboardScreen() {
  const colors = useColors();
  const { t, isRTL } = useLanguage();
  const { currency } = useSettings();
  const { invoices, totalRevenue } = useInvoices();
  const { customers } = useCustomers();
  const { products } = useProducts();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const recentInvoices = invoices.slice(0, 5);

  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header gradient background */}
      <View style={[styles.headerBg, { backgroundColor: colors.primary, paddingTop: topPad + 8 }]}>
        <View style={[styles.headerContent, { flexDirection: isRTL ? "row-reverse" : "row" }]}>
          <View>
            <Text style={styles.greeting}>{t.dashboard}</Text>
            <Text style={styles.appName}>SnapInvoice</Text>
          </View>
          <TouchableOpacity
            style={[styles.fab, { backgroundColor: "rgba(255,255,255,0.2)" }]}
            onPress={() => router.push("/create-invoice")}
          >
            <Ionicons name="add" size={26} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Revenue highlight */}
        <View style={styles.revenueCard}>
          <Text style={styles.revenueLabel}>{t.totalRevenue}</Text>
          <Text style={styles.revenueValue}>
            {totalRevenue.toFixed(0)} {currency}
          </Text>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: Platform.OS === "web" ? 100 : 100 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Stats row */}
        <View style={styles.statsRow}>
          <StatCard
            label={t.totalInvoices}
            value={String(invoices.length)}
            icon={<Ionicons name="receipt-outline" size={18} color={colors.primary} />}
            color={colors.primary}
            index={0}
          />
          <StatCard
            label={t.totalCustomers}
            value={String(customers.length)}
            icon={<Ionicons name="people-outline" size={18} color={colors.accent} />}
            color={colors.accent}
            index={1}
          />
          <StatCard
            label={t.totalProducts}
            value={String(products.length)}
            icon={<MaterialCommunityIcons name="package-variant" size={18} color={colors.success} />}
            color={colors.success}
            index={2}
          />
        </View>

        {/* Recent invoices */}
        <View style={[styles.sectionHeader, { flexDirection: isRTL ? "row-reverse" : "row" }]}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>{t.recentInvoices}</Text>
        </View>

        {recentInvoices.length === 0 ? (
          <View style={[styles.emptyState, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Ionicons name="receipt-outline" size={42} color={colors.mutedForeground} />
            <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>{t.noInvoicesYet}</Text>
            <TouchableOpacity
              style={[styles.createBtn, { backgroundColor: colors.primary }]}
              onPress={() => router.push("/create-invoice")}
            >
              <Text style={styles.createBtnText}>{t.createInvoice}</Text>
            </TouchableOpacity>
          </View>
        ) : (
          recentInvoices.map((invoice, i) => (
            <InvoiceCard
              key={invoice.id}
              invoice={invoice}
              index={i}
              onPress={() => router.push({ pathname: "/invoice-preview", params: { id: invoice.id } })}
            />
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerBg: {
    paddingHorizontal: 16,
    paddingBottom: 60,
  },
  headerContent: {
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  greeting: {
    color: "rgba(255,255,255,0.75)",
    fontSize: 13,
    fontFamily: "Inter_400Regular",
  },
  appName: {
    color: "#fff",
    fontSize: 24,
    fontFamily: "Inter_700Bold",
  },
  fab: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  revenueCard: {
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.15)",
    padding: 20,
    alignItems: "center",
  },
  revenueLabel: {
    color: "rgba(255,255,255,0.75)",
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    marginBottom: 6,
  },
  revenueValue: {
    color: "#fff",
    fontSize: 36,
    fontFamily: "Inter_700Bold",
  },
  scroll: {
    flex: 1,
    marginTop: -40,
  },
  scrollContent: {
    paddingTop: 0,
    gap: 0,
  },
  statsRow: {
    flexDirection: "row",
    gap: 10,
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  sectionHeader: {
    paddingHorizontal: 16,
    marginBottom: 12,
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionTitle: {
    fontSize: 17,
    fontFamily: "Inter_700Bold",
  },
  emptyState: {
    marginHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    padding: 32,
    alignItems: "center",
    gap: 12,
  },
  emptyText: {
    fontSize: 15,
    fontFamily: "Inter_400Regular",
  },
  createBtn: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
    marginTop: 4,
  },
  createBtnText: {
    color: "#fff",
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
});
