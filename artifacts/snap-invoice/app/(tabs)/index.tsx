import { Feather, Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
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

import Animated, { FadeInDown, FadeInRight } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { GlassButton } from "@/components/GlassButton";
import { QuickActionButton } from "@/components/QuickActionButton";
import { RevenueCard } from "@/components/RevenueCard";
import { useCustomers } from "@/context/CustomersContext";
import { useInvoices } from "@/context/InvoicesContext";
import { useLanguage } from "@/context/LanguageContext";
import { useProducts } from "@/context/ProductsContext";
import { useSettings } from "@/context/SettingsContext";
import { useColors } from "@/hooks/useColors";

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

export default function DashboardScreen() {
  const colors = useColors();
  const { t, isRTL } = useLanguage();
  const { currency } = useSettings();
  const { invoices, totalRevenue } = useInvoices();
  const { customers } = useCustomers();
  const { products } = useProducts();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;
  const recentInvoices = invoices.slice(0, 6);

  return (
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
          totalRevenue={totalRevenue}
          invoiceCount={invoices.length}
          onNewInvoice={() => router.push("/create-invoice")}
        />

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
            onPress={() => {}}
          />
          <QuickActionButton
            icon={<MaterialCommunityIcons name="package-variant-closed" size={22} color="#FBBF24" />}
            label={t.products}
            accentColor="#FBBF24"
            onPress={() => {}}
          />
          <QuickActionButton
            icon={<Feather name="more-horizontal" size={22} color="#06B6D4" />}
            label="Plus"
            accentColor="#06B6D4"
            onPress={() => {}}
          />
        </View>

        {/* Stats row */}
        <View style={styles.statsRow}>
          <View style={[styles.miniStat, { backgroundColor: colors.card, borderColor: "#7C6FF7" + "30", borderWidth: 1 }]}>
            <Text style={[styles.miniStatValue, { color: "#7C6FF7" }]}>{customers.length}</Text>
            <Text style={[styles.miniStatLabel, { color: colors.mutedForeground }]}>{t.customers}</Text>
          </View>
          <View style={[styles.miniStat, { backgroundColor: colors.card, borderColor: "#34D399" + "30", borderWidth: 1 }]}>
            <Text style={[styles.miniStatValue, { color: "#34D399" }]}>{products.length}</Text>
            <Text style={[styles.miniStatLabel, { color: colors.mutedForeground }]}>{t.products}</Text>
          </View>
          <View style={[styles.miniStat, { backgroundColor: colors.card, borderColor: "#FBBF24" + "30", borderWidth: 1 }]}>
            <Text style={[styles.miniStatValue, { color: "#FBBF24" }]}>{invoices.length}</Text>
            <Text style={[styles.miniStatLabel, { color: colors.mutedForeground }]}>{t.invoices}</Text>
          </View>
        </View>

        {/* Recent Transactions */}
        <View style={styles.section}>
          <View style={[styles.sectionHeader, { flexDirection: isRTL ? "row-reverse" : "row" }]}>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>{t.recentInvoices}</Text>
            {invoices.length > 0 && (
              <TouchableOpacity>
                <Text style={[styles.seeAll, { color: colors.primary }]}>Voir tout</Text>
              </TouchableOpacity>
            )}
          </View>

          {recentInvoices.length === 0 ? (
            <Animated.View
              entering={FadeInDown.springify()}
              style={[styles.emptyCard, { backgroundColor: colors.card, borderColor: colors.border }]}
            >
              <View style={[styles.emptyIcon, { backgroundColor: colors.primary + "22" }]}>
                <Ionicons name="receipt-outline" size={28} color={colors.primary} />
              </View>
              <Text style={[styles.emptyTitle, { color: colors.foreground }]}>{t.noInvoicesYet}</Text>
              <Text style={[styles.emptySubtitle, { color: colors.mutedForeground }]}>
                Créez votre première facture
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
                  entering={FadeInRight.delay(i * 60).springify()}
                >
                  <TouchableOpacity
                    style={[
                      styles.transactionRow,
                      i < recentInvoices.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.divider },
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
                        {formatDate(invoice.createdAt)}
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
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: 16,
    paddingBottom: 20,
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
  quickActions: {
    flexDirection: "row",
    marginHorizontal: 16,
    marginTop: 24,
    marginBottom: 20,
  },
  statsRow: {
    flexDirection: "row",
    gap: 10,
    marginHorizontal: 16,
    marginBottom: 26,
  },
  miniStat: {
    flex: 1,
    borderRadius: 16,
    padding: 14,
    alignItems: "center",
    gap: 5,
  },
  miniStatValue: {
    fontSize: 24,
    fontFamily: "Inter_700Bold",
  },
  miniStatLabel: {
    fontSize: 10,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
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
