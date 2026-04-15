import { Feather, Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import Animated, { FadeInDown, FadeInRight } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { GlassButton } from "@/components/GlassButton";
import { ScreenTransition } from "@/components/ScreenTransition";
import { DailyBarChart } from "@/components/DailyBarChart";
import { Period, PeriodFilterBar } from "@/components/PeriodFilterBar";
import { QuickActionButton } from "@/components/QuickActionButton";
import { RevenueCard } from "@/components/RevenueCard";
import { RevenueStatsGrid } from "@/components/RevenueStatsGrid";
import { TopRankingList } from "@/components/TopRankingList";
import { useCustomers } from "@/context/CustomersContext";
import { useInvoices } from "@/context/InvoicesContext";
import { useLanguage } from "@/context/LanguageContext";
import { useProducts } from "@/context/ProductsContext";
import { useColors } from "@/hooks/useColors";

function getInitials(name: string) {
  return name.split(" ").map((w) => w[0]).join("").substring(0, 2).toUpperCase();
}

const AVATAR_COLORS = ["#7C6FF7", "#34D399", "#FBBF24", "#F43F5E", "#06B6D4", "#A78BFA"];
function getAvatarColor(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash += name.charCodeAt(i);
  return AVATAR_COLORS[hash % AVATAR_COLORS.length];
}

function formatDate(isoDate: string, todayLabel: string) {
  const d = new Date(isoDate);
  const now = new Date();
  const diff = Math.floor((now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24));
  if (diff === 0) return todayLabel;
  return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}`;
}

function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function getPeriodRange(period: Period): { start: Date; end: Date; prevStart: Date; prevEnd: Date } {
  const now = new Date();
  const todayStart = startOfDay(now);
  const todayEnd = new Date(todayStart.getTime() + 86400000 - 1);

  if (period === "today") {
    const prevStart = new Date(todayStart);
    prevStart.setDate(prevStart.getDate() - 1);
    const prevEnd = new Date(todayEnd);
    prevEnd.setDate(prevEnd.getDate() - 1);
    return { start: todayStart, end: todayEnd, prevStart, prevEnd };
  }

  if (period === "week") {
    const weekStart = new Date(todayStart);
    weekStart.setDate(todayStart.getDate() - todayStart.getDay());
    const elapsedMs = now.getTime() - weekStart.getTime();
    const prevStart = new Date(weekStart);
    prevStart.setDate(prevStart.getDate() - 7);
    const prevEnd = new Date(prevStart.getTime() + elapsedMs);
    return { start: weekStart, end: now, prevStart, prevEnd };
  }

  if (period === "month") {
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const elapsedMs = now.getTime() - monthStart.getTime();
    const prevMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const prevMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59, 999);
    const prevEnd = new Date(Math.min(prevMonthStart.getTime() + elapsedMs, prevMonthEnd.getTime()));
    return { start: monthStart, end: now, prevStart: prevMonthStart, prevEnd };
  }

  return {
    start: new Date(0),
    end: now,
    prevStart: new Date(0),
    prevEnd: new Date(0),
  };
}

function GrowthBadge({ value }: { value: number | null }) {
  if (value === null) return null;
  const isPositive = value >= 0;
  const color = isPositive ? "#34D399" : "#F43F5E";
  const icon = isPositive ? "trending-up" : "trending-down";
  return (
    <View style={[growthStyles.badge, { backgroundColor: color + "22" }]}>
      <Ionicons name={icon} size={12} color={color} />
      <Text style={[growthStyles.text, { color }]}>
        {isPositive ? "+" : ""}{value.toFixed(1)}%
      </Text>
    </View>
  );
}

const growthStyles = StyleSheet.create({
  badge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 3,
    alignSelf: "flex-start",
  },
  text: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
  },
});

export default function DashboardScreen() {
  const colors = useColors();
  const { t, isRTL } = useLanguage();
  const { invoices, totalRevenue, todayRevenue, weekRevenue, monthRevenue, averageInvoiceValue, last7DaysRevenue, topCustomers, topProducts, getRevenueForPeriod } = useInvoices();
  const { customers } = useCustomers();
  const { products } = useProducts();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [activePeriod, setActivePeriod] = useState<Period>("month");

  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;
  const recentInvoices = invoices.slice(0, 6);

  const { periodRevenue, growthPct } = useMemo(() => {
    if (activePeriod === "all") {
      return { periodRevenue: totalRevenue, growthPct: null };
    }
    const { start, end, prevStart, prevEnd } = getPeriodRange(activePeriod);
    const current = getRevenueForPeriod(start, end);
    const previous = getRevenueForPeriod(prevStart, prevEnd);
    const growth = previous === 0 ? null : ((current - previous) / previous) * 100;
    return { periodRevenue: current, growthPct: growth };
  }, [activePeriod, invoices]);

  const topCustomerItems = topCustomers.map((c) => ({
    id: c.customerId,
    name: c.customerName,
    subtitle: `${c.invoiceCount} ${t.invoices.toLowerCase()}`,
    total: c.total,
  }));

  const topProductItems = topProducts.map((p) => ({
    id: p.productId,
    name: p.productName,
    subtitle: `${p.unitsSold} ${t.unitsSold}`,
    total: p.total,
  }));

  return (
    <ScreenTransition>
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 130 }}
      >
        {/* Header */}
        <View style={[styles.header, { paddingTop: topPad + 12 }]}>
          <View style={[styles.headerRow, { flexDirection: isRTL ? "row-reverse" : "row" }]}>
            <View style={{ flex: 1, alignItems: isRTL ? "flex-end" : "flex-start" }}>
              <Text style={[styles.greetingLabel, { color: colors.mutedForeground }]}>
                {t.dashboard}
              </Text>
              <Text style={[styles.greetingValue, { color: colors.foreground }]}>
                SnapInvoice
              </Text>
            </View>
            <GlassButton
              icon={<Ionicons name="notifications-outline" size={20} color={colors.primary} />}
              onPress={() => {}}
              accentColor={colors.primary}
              size="sm"
              style={{ width: 44, height: 44, alignItems: "center", justifyContent: "center" }}
            />
          </View>
        </View>

        {/* Revenue Hero Card */}
        <RevenueCard
          totalRevenue={periodRevenue}
          invoiceCount={invoices.length}
          onNewInvoice={() => router.push("/create-invoice")}
          growthBadge={<GrowthBadge value={growthPct} />}
        />

        {/* Period Filter */}
        <View style={styles.periodBar}>
          <PeriodFilterBar activePeriod={activePeriod} onPeriodChange={setActivePeriod} />
        </View>

        {/* 7-Day Bar Chart */}
        <View style={styles.chartSection}>
          <Text style={[styles.sectionTitle, { color: colors.foreground, marginHorizontal: 16, marginBottom: 12, textAlign: isRTL ? "right" : "left" }]}>
            {t.last7Days}
          </Text>
          <DailyBarChart data={last7DaysRevenue} />
        </View>

        {/* Stats Grid */}
        <View style={styles.statsSection}>
          <RevenueStatsGrid
            todayRevenue={todayRevenue}
            weekRevenue={weekRevenue}
            monthRevenue={monthRevenue}
            averageInvoiceValue={averageInvoiceValue}
          />
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <QuickActionButton
            icon={<Ionicons name="add" size={24} color="#fff" />}
            label={t.createInvoice}
            onPress={() => router.push("/create-invoice")}
            primary
          />
          <QuickActionButton
            icon={<Ionicons name="people-outline" size={22} color="#34D399" />}
            label={t.customers}
            accentColor="#34D399"
            onPress={() => router.push("/(tabs)/customers")}
          />
          <QuickActionButton
            icon={<MaterialCommunityIcons name="package-variant-closed" size={22} color="#FBBF24" />}
            label={t.products}
            accentColor="#FBBF24"
            onPress={() => router.push("/(tabs)/products")}
          />
          <QuickActionButton
            icon={<Feather name="file-text" size={22} color="#06B6D4" />}
            label={t.invoices}
            accentColor="#06B6D4"
            onPress={() => router.push("/(tabs)/invoices")}
          />
        </View>

        {/* Top Customers */}
        <View style={styles.rankSection}>
          <TopRankingList
            title={t.topCustomers}
            items={topCustomerItems}
            accentColor="#7C6FF7"
            emptyMessage={t.noTopCustomers}
          />
        </View>

        {/* Top Products */}
        <View style={styles.rankSection}>
          <TopRankingList
            title={t.topProducts}
            items={topProductItems}
            accentColor="#34D399"
            emptyMessage={t.noTopProducts}
          />
        </View>

        {/* Recent Invoices */}
        <View style={styles.section}>
          <View style={[styles.sectionHeader, { flexDirection: isRTL ? "row-reverse" : "row" }]}>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>{t.recentInvoices}</Text>
            {invoices.length > 0 && (
              <TouchableOpacity onPress={() => router.push("/(tabs)/invoices")}>
                <Text style={[styles.seeAll, { color: colors.primary }]}>{t.seeAll}</Text>
              </TouchableOpacity>
            )}
          </View>

          {recentInvoices.length === 0 ? (
            <Animated.View
              entering={FadeInDown.duration(280)}
              style={[styles.emptyCard, { backgroundColor: colors.card, borderColor: colors.border }]}
            >
              <View style={[styles.emptyIcon, { backgroundColor: colors.primary + "22" }]}>
                <Ionicons name="receipt-outline" size={28} color={colors.primary} />
              </View>
              <Text style={[styles.emptyTitle, { color: colors.foreground }]}>{t.noInvoicesYet}</Text>
              <Text style={[styles.emptySubtitle, { color: colors.mutedForeground }]}>
                {t.createFirstInvoice}
              </Text>
              <TouchableOpacity
                style={[styles.emptyBtn, { backgroundColor: colors.primary }]}
                onPress={() => router.push("/create-invoice")}
              >
                <Text style={styles.emptyBtnText}>{t.createInvoice}</Text>
              </TouchableOpacity>
            </Animated.View>
          ) : (
            <View style={[styles.transactionsList, { backgroundColor: colors.card, borderColor: colors.border }]}>
              {recentInvoices.map((invoice, i) => (
                <Animated.View
                  key={invoice.id}
                  entering={FadeInRight.delay(i * 40).duration(220)}
                >
                  <TouchableOpacity
                    style={[
                      styles.transactionRow,
                      i < recentInvoices.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.border },
                      { flexDirection: isRTL ? "row-reverse" : "row" },
                    ]}
                    onPress={() => router.push({ pathname: "/invoice-preview", params: { id: invoice.id } })}
                    activeOpacity={0.6}
                  >
                    <View style={[styles.txAvatar, { backgroundColor: getAvatarColor(invoice.customerName) + "25", borderColor: getAvatarColor(invoice.customerName) + "55", borderWidth: 1 }]}>
                      <Text style={[styles.txAvatarText, { color: getAvatarColor(invoice.customerName) }]}>{getInitials(invoice.customerName)}</Text>
                    </View>
                    <View style={[styles.txInfo, { alignItems: isRTL ? "flex-end" : "flex-start" }]}>
                      <Text style={[styles.txName, { color: colors.foreground }]} numberOfLines={1}>
                        {invoice.customerName}
                      </Text>
                      <Text style={[styles.txSub, { color: colors.mutedForeground }]}>
                        {invoice.invoiceNumber}
                      </Text>
                    </View>
                    <View style={{ alignItems: "flex-end" }}>
                      <Text style={[styles.txAmount, { color: colors.foreground }]}>
                        {invoice.total.toFixed(0)} {invoice.currency}
                      </Text>
                      <Text style={[styles.txDate, { color: colors.mutedForeground }]}>
                        {formatDate(invoice.createdAt, t.today)}
                      </Text>
                    </View>
                    <Ionicons name="chevron-forward" size={14} color={colors.mutedForeground} style={{ marginLeft: 4 }} />
                  </TouchableOpacity>
                </Animated.View>
              ))}
            </View>
          )}
        </View>
      </ScrollView>
    </View>
    </ScreenTransition>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  headerRow: {
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  greetingLabel: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  greetingValue: {
    fontSize: 26,
    fontFamily: "Inter_700Bold",
  },
  notifBtn: {
    width: 42,
    height: 42,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
  },
  periodBar: {
    marginTop: 16,
    marginBottom: 8,
  },
  chartSection: {
    marginTop: 20,
    marginBottom: 20,
  },
  statsSection: {
    marginBottom: 24,
  },
  quickActions: {
    flexDirection: "row",
    marginHorizontal: 16,
    marginBottom: 28,
  },
  rankSection: {
    marginBottom: 24,
  },
  section: {
    marginHorizontal: 16,
  },
  sectionHeader: {
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 17,
    fontFamily: "Inter_700Bold",
  },
  seeAll: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
  },
  emptyCard: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 32,
    alignItems: "center",
    gap: 10,
  },
  emptyIcon: {
    width: 62,
    height: 62,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  emptyTitle: {
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
  },
  emptySubtitle: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
  },
  emptyBtn: {
    marginTop: 8,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
  },
  emptyBtnText: {
    color: "#fff",
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
  transactionsList: {
    borderRadius: 20,
    borderWidth: 1,
    overflow: "hidden",
  },
  transactionRow: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    alignItems: "center",
    gap: 12,
  },
  txAvatar: {
    width: 42,
    height: 42,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  txAvatarText: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
  },
  txInfo: {
    flex: 1,
    gap: 2,
  },
  txName: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
  txSub: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
  },
  txAmount: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
  },
  txDate: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
  },
});
