import { Feather, Ionicons } from "@expo/vector-icons";
import * as Clipboard from "expo-clipboard";
import * as Haptics from "expo-haptics";
import { useLocalSearchParams, useRouter } from "expo-router";
import * as Sharing from "expo-sharing";
import React, { useEffect, useRef } from "react";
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
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useInvoices } from "@/context/InvoicesContext";
import { useLanguage } from "@/context/LanguageContext";
import { useColors } from "@/hooks/useColors";
import { formatInvoiceText } from "@/utils/invoiceFormatter";

function ReceiptLine({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <Animated.Text entering={FadeInDown.delay(delay).duration(150)} style={styles.receiptText}>
      {text}
    </Animated.Text>
  );
}

function formatDate(isoDate: string): string {
  const d = new Date(isoDate);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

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

  const printAnim = useSharedValue(0);
  useEffect(() => {
    printAnim.value = withTiming(1, { duration: 600 });
  }, []);

  const handleCopy = async () => {
    await Clipboard.setStringAsync(invoiceText);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    Alert.alert("", t.copied);
  };

  const handleShare = async () => {
    if (Platform.OS === "web") {
      await handleCopy();
      return;
    }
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
    } catch {
      await handleCopy();
    }
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handleDelete = () => {
    Alert.alert("", t.deleteConfirm, [
      { text: t.cancel, style: "cancel" },
      {
        text: t.delete,
        style: "destructive",
        onPress: async () => {
          if (invoice) {
            await deleteInvoice(invoice.id);
            router.back();
          }
        },
      },
    ]);
  };

  if (!invoice) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background, justifyContent: "center", alignItems: "center" }]}>
        <Text style={{ color: colors.mutedForeground }}>Invoice not found</Text>
      </View>
    );
  }

  const SEP = "----------------------------------------";

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.border, paddingTop: topPad + 8 }]}>
        <View style={[styles.headerRow, { flexDirection: isRTL ? "row-reverse" : "row" }]}>
          <TouchableOpacity onPress={() => router.back()} style={styles.headerBtn}>
            <Ionicons name={isRTL ? "arrow-forward" : "arrow-back"} size={22} color={colors.foreground} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: colors.foreground }]}>{t.invoicePreview}</Text>
          <View style={[styles.headerActions, { flexDirection: isRTL ? "row-reverse" : "row" }]}>
            <TouchableOpacity onPress={handleCopy} style={[styles.headerBtn, { backgroundColor: colors.muted }]}>
              <Feather name="copy" size={18} color={colors.foreground} />
            </TouchableOpacity>
            <TouchableOpacity onPress={handleShare} style={[styles.headerBtn, { backgroundColor: colors.primary }]}>
              <Feather name="share-2" size={18} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity onPress={handleDelete} style={[styles.headerBtn, { backgroundColor: colors.destructive + "18" }]}>
              <Feather name="trash-2" size={18} color={colors.destructive} />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 32 }]} showsVerticalScrollIndicator={false}>
        {/* Invoice badge */}
        <Animated.View entering={FadeIn.duration(400)} style={[styles.invoiceBadge, { backgroundColor: colors.primary + "18", borderColor: colors.primary }]}>
          <Text style={[styles.invoiceNumber, { color: colors.primary }]}>{invoice.invoiceNumber}</Text>
          <Text style={[styles.invoiceTotal, { color: colors.primary }]}>
            {invoice.total.toFixed(2)} {invoice.currency}
          </Text>
        </Animated.View>

        {/* Receipt Paper */}
        <Animated.View
          entering={FadeInDown.delay(200).springify()}
          style={[styles.receipt, { backgroundColor: "#fafaf8", borderColor: "#e0ddd8" }]}
        >
          <ReceiptLine text={"        *** SnapInvoice ***"} delay={0} />
          <ReceiptLine text={SEP} delay={50} />
          <ReceiptLine text={`Date        : ${formatDate(invoice.createdAt)}`} delay={100} />
          <ReceiptLine text={`Facture N°  : ${invoice.invoiceNumber}`} delay={130} />
          <ReceiptLine text={SEP} delay={160} />
          <ReceiptLine text={`Nom         : ${invoice.customerName}`} delay={200} />
          <ReceiptLine text={`Téléphone   : ${invoice.customerPhone}`} delay={230} />
          {invoice.customerAddress ? <ReceiptLine text={`Adresse     : ${invoice.customerAddress}`} delay={260} /> : null}
          {invoice.customerCity ? <ReceiptLine text={`Ville       : ${invoice.customerCity}`} delay={290} /> : null}
          <ReceiptLine text={SEP} delay={320} />
          <ReceiptLine text={"Articles:"} delay={360} />
          <ReceiptLine text={""} delay={380} />
          {invoice.items.map((item, i) => (
            <React.Fragment key={item.productId}>
              <ReceiptLine text={`- ${item.productName}`} delay={400 + i * 50} />
              <ReceiptLine text={`  x${item.quantity} = ${(item.price * item.quantity).toFixed(2)} ${invoice.currency}`} delay={420 + i * 50} />
            </React.Fragment>
          ))}
          <ReceiptLine text={""} delay={500} />
          <ReceiptLine text={SEP} delay={540} />
          <ReceiptLine text={`TOTAL: ${invoice.total.toFixed(2)} ${invoice.currency}`} delay={580} />
          <ReceiptLine text={SEP} delay={620} />
          <ReceiptLine text={"   Merci pour votre confiance"} delay={660} />
          <ReceiptLine text={SEP} delay={700} />
        </Animated.View>

        {/* Action buttons */}
        <Animated.View entering={FadeInDown.delay(800).springify()} style={styles.actions}>
          <TouchableOpacity
            style={[styles.actionBtn, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={handleCopy}
          >
            <Feather name="copy" size={20} color={colors.foreground} />
            <Text style={[styles.actionBtnText, { color: colors.foreground }]}>{t.copyInvoice}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionBtn, { backgroundColor: colors.primary }]}
            onPress={handleShare}
          >
            <Feather name="share-2" size={20} color="#fff" />
            <Text style={[styles.actionBtnText, { color: "#fff" }]}>{t.shareInvoice}</Text>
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
  headerTitle: {
    fontSize: 17,
    fontFamily: "Inter_600SemiBold",
  },
  headerActions: {
    gap: 8,
  },
  headerBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    padding: 16,
    gap: 20,
  },
  invoiceBadge: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  invoiceNumber: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
  invoiceTotal: {
    fontSize: 22,
    fontFamily: "Inter_700Bold",
  },
  receipt: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
    gap: 2,
  },
  receiptText: {
    fontFamily: "Inter_400Regular",
    fontSize: 12,
    lineHeight: 18,
    color: "#1a1a1a",
    letterSpacing: 0.3,
  },
  actions: {
    flexDirection: "row",
    gap: 12,
  },
  actionBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
    paddingVertical: 14,
    borderWidth: 1,
    gap: 8,
  },
  actionBtnText: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
});
