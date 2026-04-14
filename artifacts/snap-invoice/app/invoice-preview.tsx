import { Feather, Ionicons } from "@expo/vector-icons";
import * as Clipboard from "expo-clipboard";
import * as Haptics from "expo-haptics";

import { useLocalSearchParams, useRouter } from "expo-router";
import * as Sharing from "expo-sharing";
import React, { useEffect } from "react";
import {
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, {
  FadeIn,
  FadeInDown,
  FadeInUp,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useInvoices } from "@/context/InvoicesContext";
import { useLanguage } from "@/context/LanguageContext";
import { useColors } from "@/hooks/useColors";
import { formatInvoiceText } from "@/utils/invoiceFormatter";

function formatDate(isoDate: string): string {
  const d = new Date(isoDate);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}  ${pad(d.getHours())}:${pad(d.getMinutes())}`;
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

const SEP = "─".repeat(36);

export default function InvoicePreviewScreen() {
  const colors = useColors();
  const { t, isRTL } = useLanguage();
  const { invoices, deleteInvoice } = useInvoices();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();

  const invoice = invoices.find((inv) => inv.id === id);
  const invoiceText = invoice ? formatInvoiceText(invoice) : "";

  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;

  // Ticket reveal animation
  const receiptY = useSharedValue(40);
  const receiptOpacity = useSharedValue(0);
  useEffect(() => {
    receiptY.value = withDelay(300, withTiming(0, { duration: 500 }));
    receiptOpacity.value = withDelay(300, withTiming(1, { duration: 500 }));
  }, []);
  const receiptStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: receiptY.value }],
    opacity: receiptOpacity.value,
  }));

  const handleCopy = async () => {
    await Clipboard.setStringAsync(invoiceText);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    Alert.alert("", t.copied);
  };

  const handleShare = async () => {
    if (Platform.OS === "web") { await handleCopy(); return; }
    try {
      const isAvailable = await Sharing.isAvailableAsync();
      if (isAvailable) {
        await Sharing.shareAsync("data:text/plain;base64," + btoa(unescape(encodeURIComponent(invoiceText))), {
          mimeType: "text/plain",
          dialogTitle: invoice?.invoiceNumber,
          UTI: "public.plain-text",
        });
      } else {
        await handleCopy();
      }
    } catch { await handleCopy(); }
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handleDelete = () => {
    Alert.alert("", t.deleteConfirm, [
      { text: t.cancel, style: "cancel" },
      {
        text: t.delete,
        style: "destructive",
        onPress: async () => {
          if (invoice) { await deleteInvoice(invoice.id); router.back(); }
        },
      },
    ]);
  };

  if (!invoice) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background, alignItems: "center", justifyContent: "center" }]}>
        <Text style={{ color: colors.mutedForeground }}>Facture introuvable</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.border, paddingTop: topPad + 8 }]}>
        <View style={[styles.headerRow, { flexDirection: isRTL ? "row-reverse" : "row" }]}>
          <TouchableOpacity onPress={() => router.back()} style={[styles.iconBtn, { backgroundColor: colors.muted }]}>
            <Ionicons name={isRTL ? "arrow-forward" : "arrow-back"} size={20} color={colors.foreground} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: colors.foreground }]}>{t.invoicePreview}</Text>
          <View style={[{ flexDirection: "row", gap: 8 }]}>
            <TouchableOpacity onPress={handleDelete} style={[styles.iconBtn, { backgroundColor: colors.destructive + "15" }]}>
              <Feather name="trash-2" size={17} color={colors.destructive} />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 100 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Invoice hero card */}
        <Animated.View entering={FadeIn.duration(400)}>
          <View style={[styles.heroCard, { backgroundColor: getAvatarColor(invoice.customerName) }]}>
            <View style={styles.heroDecorCircle} />
            <View style={styles.heroDecorCircle2} />
            <View style={[styles.heroTop, { flexDirection: isRTL ? "row-reverse" : "row" }]}>
              <View style={[styles.heroAvatar, { backgroundColor: "rgba(255,255,255,0.2)" }]}>
                <Text style={styles.heroAvatarText}>{getInitials(invoice.customerName)}</Text>
              </View>
              <View style={[{ flex: 1, alignItems: isRTL ? "flex-end" : "flex-start" }]}>
                <Text style={styles.heroCustomerName} numberOfLines={1}>{invoice.customerName}</Text>
                <Text style={styles.heroCustomerSub}>{invoice.customerPhone}</Text>
              </View>
              <View style={[styles.heroBadge, { backgroundColor: "rgba(255,255,255,0.18)" }]}>
                <Text style={styles.heroBadgeText}>{invoice.invoiceNumber}</Text>
              </View>
            </View>
            <View style={styles.heroBottom}>
              <Text style={styles.heroAmountLabel}>TOTAL</Text>
              <Text style={styles.heroAmount}>{invoice.total.toFixed(2)} {invoice.currency}</Text>
              <Text style={styles.heroDate}>{formatDate(invoice.createdAt)}</Text>
            </View>
          </View>
        </Animated.View>

        {/* Receipt paper */}
        <Animated.View style={[styles.receiptWrapper, receiptStyle]}>
          <View style={[styles.receiptTop, { backgroundColor: "#FEFDF8" }]}>
            <View style={styles.zigzag} />
          </View>
          <View style={[styles.receipt, { backgroundColor: "#FEFDF8" }]}>
            {/* Header */}
            <Text style={styles.receiptTitle}>★  SnapInvoice  ★</Text>
            <Text style={styles.receiptSep}>{SEP}</Text>
            <Text style={styles.receiptLine}>{`Date        : ${formatDate(invoice.createdAt)}`}</Text>
            <Text style={styles.receiptLine}>{`Facture N°  : ${invoice.invoiceNumber}`}</Text>
            <Text style={styles.receiptSep}>{SEP}</Text>
            <Text style={styles.receiptLine}>{`Nom         : ${invoice.customerName}`}</Text>
            <Text style={styles.receiptLine}>{`Téléphone   : ${invoice.customerPhone}`}</Text>
            {invoice.customerAddress ? <Text style={styles.receiptLine}>{`Adresse     : ${invoice.customerAddress}`}</Text> : null}
            {invoice.customerCity ? <Text style={styles.receiptLine}>{`Ville       : ${invoice.customerCity}`}</Text> : null}
            <Text style={styles.receiptSep}>{SEP}</Text>
            <Text style={styles.receiptLabel}>Articles :</Text>
            <Text style={styles.receiptLine}>{""}</Text>
            {invoice.items.map((item, i) => (
              <View key={item.productId}>
                <View style={styles.receiptItemRow}>
                  <Text style={styles.receiptItemName} numberOfLines={1}>· {item.productName}</Text>
                  <Text style={styles.receiptItemTotal}>
                    {(item.price * item.quantity).toFixed(2)}
                  </Text>
                </View>
                <Text style={styles.receiptItemSub}>  x{item.quantity} × {item.price.toFixed(2)} {invoice.currency}</Text>
              </View>
            ))}
            <Text style={styles.receiptLine}>{""}</Text>
            <Text style={styles.receiptSep}>{SEP}</Text>
            <View style={styles.receiptTotalRow}>
              <Text style={styles.receiptTotalLabel}>TOTAL</Text>
              <Text style={styles.receiptTotalValue}>{invoice.total.toFixed(2)} {invoice.currency}</Text>
            </View>
            <Text style={styles.receiptSep}>{SEP}</Text>
            <Text style={styles.receiptFooter}>  Merci pour votre confiance  </Text>
            <Text style={styles.receiptSep}>{SEP}</Text>
          </View>
          {/* Bottom jagged edge */}
          <View style={[styles.receiptBottom, { backgroundColor: "#FEFDF8" }]}>
            <View style={styles.zigzagBottom} />
          </View>
        </Animated.View>

        {/* Action buttons */}
        <Animated.View
          entering={FadeInUp.delay(700).springify()}
          style={[styles.actions, { flexDirection: isRTL ? "row-reverse" : "row" }]}
        >
          <TouchableOpacity
            style={[styles.actionBtn, { backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1 }]}
            onPress={handleCopy}
          >
            <Feather name="copy" size={18} color={colors.foreground} />
            <Text style={[styles.actionBtnText, { color: colors.foreground }]}>{t.copyInvoice}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.shareBtn, { backgroundColor: colors.primary }]}
            onPress={handleShare}
            activeOpacity={0.85}
          >
            <Feather name="share-2" size={18} color="#fff" />
            <Text style={styles.shareBtnText}>{t.shareInvoice}</Text>
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: 16,
    paddingBottom: 14,
    borderBottomWidth: 1,
  },
  headerRow: {
    alignItems: "center",
    justifyContent: "space-between",
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 17,
    fontFamily: "Inter_600SemiBold",
  },
  content: {
    padding: 16,
    gap: 20,
  },
  heroCard: {
    borderRadius: 24,
    padding: 22,
    overflow: "hidden",
    minHeight: 170,
    justifyContent: "space-between",
    shadowColor: "#1B2CC1",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 10,
  },
  heroDecorCircle: {
    position: "absolute",
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: "rgba(255,255,255,0.06)",
    top: -40,
    right: -30,
  },
  heroDecorCircle2: {
    position: "absolute",
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "rgba(100,149,255,0.12)",
    bottom: -20,
    left: 40,
  },
  heroTop: {
    alignItems: "center",
    gap: 12,
  },
  heroAvatar: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  heroAvatarText: {
    color: "#fff",
    fontSize: 16,
    fontFamily: "Inter_700Bold",
  },
  heroCustomerName: {
    color: "#fff",
    fontSize: 16,
    fontFamily: "Inter_700Bold",
  },
  heroCustomerSub: {
    color: "rgba(255,255,255,0.6)",
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
  },
  heroBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  heroBadgeText: {
    color: "rgba(255,255,255,0.85)",
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.5,
  },
  heroBottom: {
    gap: 2,
  },
  heroAmountLabel: {
    color: "rgba(255,255,255,0.55)",
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  heroAmount: {
    color: "#fff",
    fontSize: 32,
    fontFamily: "Inter_700Bold",
    letterSpacing: -0.5,
  },
  heroDate: {
    color: "rgba(255,255,255,0.5)",
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
  },
  receiptWrapper: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.10,
    shadowRadius: 16,
    elevation: 6,
  },
  receiptTop: {
    height: 16,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    overflow: "hidden",
  },
  zigzag: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 10,
    // Simple dashed pattern via backgroundColor stripe
  },
  receipt: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 8,
  },
  receiptBottom: {
    height: 16,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  },
  zigzagBottom: {},
  receiptTitle: {
    fontFamily: "Inter_700Bold",
    fontSize: 14,
    color: "#1a1a1a",
    textAlign: "center",
    letterSpacing: 1,
    marginBottom: 6,
  },
  receiptSep: {
    fontFamily: "Inter_400Regular",
    fontSize: 11,
    color: "#aaa",
    letterSpacing: 0,
    lineHeight: 20,
  },
  receiptLine: {
    fontFamily: "Inter_400Regular",
    fontSize: 11.5,
    color: "#2a2a2a",
    letterSpacing: 0.2,
    lineHeight: 19,
  },
  receiptLabel: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 11.5,
    color: "#1a1a1a",
    lineHeight: 22,
  },
  receiptItemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  receiptItemName: {
    fontFamily: "Inter_500Medium",
    fontSize: 11.5,
    color: "#1a1a1a",
    flex: 1,
    lineHeight: 20,
  },
  receiptItemTotal: {
    fontFamily: "Inter_700Bold",
    fontSize: 11.5,
    color: "#1a1a1a",
  },
  receiptItemSub: {
    fontFamily: "Inter_400Regular",
    fontSize: 10.5,
    color: "#888",
    lineHeight: 18,
    marginBottom: 4,
  },
  receiptTotalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 4,
  },
  receiptTotalLabel: {
    fontFamily: "Inter_700Bold",
    fontSize: 14,
    color: "#1a1a1a",
    letterSpacing: 1,
  },
  receiptTotalValue: {
    fontFamily: "Inter_700Bold",
    fontSize: 16,
    color: "#1B2CC1",
  },
  receiptFooter: {
    fontFamily: "Inter_500Medium",
    fontSize: 12,
    color: "#555",
    textAlign: "center",
    paddingVertical: 6,
  },
  actions: {
    gap: 12,
  },
  actionBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
    paddingVertical: 14,
    gap: 8,
  },
  actionBtnText: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
  shareBtn: {
    flex: 1,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    gap: 8,
    shadowColor: "#1B2CC1",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  shareBtnText: {
    color: "#fff",
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
});
