import { Feather, Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, {
  FadeInDown,
  FadeInRight,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ProductCard } from "@/components/ProductCard";
import { Customer, useCustomers } from "@/context/CustomersContext";
import { useInvoices } from "@/context/InvoicesContext";
import { useLanguage } from "@/context/LanguageContext";
import { Product, useProducts } from "@/context/ProductsContext";
import { useSettings } from "@/context/SettingsContext";
import { useColors } from "@/hooks/useColors";

interface CartItem {
  product: Product;
  quantity: number;
}

function QuantityStepper({ item, onUpdate }: { item: CartItem; onUpdate: (q: number) => void }) {
  const colors = useColors();
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  const handleChange = (delta: number) => {
    scale.value = withSequence(withSpring(0.85, { damping: 10 }), withSpring(1, { damping: 12 }));
    const next = Math.max(1, item.quantity + delta);
    onUpdate(next);
    Haptics.selectionAsync();
  };

  return (
    <Animated.View style={[animStyle, styles.stepperRow]}>
      <TouchableOpacity
        onPress={() => handleChange(-1)}
        style={[styles.stepperBtn, { backgroundColor: colors.muted, borderColor: colors.border, borderWidth: 1 }]}
      >
        <Feather name="minus" size={14} color={colors.foreground} />
      </TouchableOpacity>
      <Text style={[styles.stepperValue, { color: colors.foreground }]}>{item.quantity}</Text>
      <TouchableOpacity
        onPress={() => handleChange(1)}
        style={[styles.stepperBtn, { backgroundColor: colors.primary }]}
      >
        <Feather name="plus" size={14} color="#fff" />
      </TouchableOpacity>
    </Animated.View>
  );
}

function CartItemRow({ item, onUpdate, onRemove }: { item: CartItem; onUpdate: (q: number) => void; onRemove: () => void }) {
  const colors = useColors();
  const { currency } = useSettings();
  const { isRTL } = useLanguage();

  return (
    <Animated.View
      entering={FadeInRight.springify()}
      style={[styles.cartItem, { backgroundColor: colors.card, borderColor: colors.border }]}
    >
      <View style={[{ flexDirection: isRTL ? "row-reverse" : "row", alignItems: "center", gap: 12 }]}>
        <View style={[styles.cartItemIcon, { backgroundColor: colors.secondary }]}>
          <Feather name="package" size={16} color={colors.primary} />
        </View>
        <View style={[styles.cartItemInfo, { alignItems: isRTL ? "flex-end" : "flex-start" }]}>
          <Text style={[styles.cartItemName, { color: colors.foreground }]} numberOfLines={1}>
            {item.product.name}
          </Text>
          <Text style={[styles.cartItemUnit, { color: colors.mutedForeground }]}>
            {item.product.price.toFixed(2)} {currency} / unité
          </Text>
        </View>
        <View style={styles.cartItemRight}>
          <QuantityStepper item={item} onUpdate={onUpdate} />
          <Text style={[styles.cartItemTotal, { color: colors.primary }]}>
            {(item.product.price * item.quantity).toFixed(2)}
          </Text>
          <TouchableOpacity onPress={onRemove}>
            <Feather name="x" size={16} color={colors.mutedForeground} />
          </TouchableOpacity>
        </View>
      </View>
    </Animated.View>
  );
}

const AVATAR_COLORS = ["#1B2CC1", "#2563EB", "#0D9488", "#7C3AED", "#DC2626", "#D97706"];
function getAvatarColor(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash += name.charCodeAt(i);
  return AVATAR_COLORS[hash % AVATAR_COLORS.length];
}

export default function CreateInvoiceScreen() {
  const colors = useColors();
  const { t, isRTL } = useLanguage();
  const { customers } = useCustomers();
  const { products } = useProducts();
  const { addInvoice } = useInvoices();
  const { currency } = useSettings();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCustomerSheet, setShowCustomerSheet] = useState(false);
  const [showProductSheet, setShowProductSheet] = useState(false);
  const [generating, setGenerating] = useState(false);

  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;
  const total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const toggleProduct = (product: Product) => {
    const exists = cart.find((i) => i.product.id === product.id);
    if (exists) {
      setCart((prev) => prev.filter((i) => i.product.id !== product.id));
    } else {
      setCart((prev) => [...prev, { product, quantity: 1 }]);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const updateQuantity = (productId: string, q: number) => {
    setCart((prev) => prev.map((i) => (i.product.id === productId ? { ...i, quantity: q } : i)));
  };

  const handleGenerate = async () => {
    if (!selectedCustomer) { Alert.alert("", t.noCustomerSelected); return; }
    if (cart.length === 0) { Alert.alert("", t.noProductsSelected); return; }
    setGenerating(true);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    const invoice = await addInvoice({
      customerId: selectedCustomer.id,
      customerName: selectedCustomer.name,
      customerPhone: selectedCustomer.phone,
      customerAddress: selectedCustomer.address,
      customerCity: selectedCustomer.city,
      items: cart.map((i) => ({
        productId: i.product.id,
        productName: i.product.name,
        price: i.product.price,
        quantity: i.quantity,
      })),
      total,
      currency,
    });
    setGenerating(false);
    router.replace({ pathname: "/invoice-preview", params: { id: invoice.id } });
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.border, paddingTop: topPad + 8 }]}>
        <View style={[styles.headerRow, { flexDirection: isRTL ? "row-reverse" : "row" }]}>
          <TouchableOpacity onPress={() => router.back()} style={[styles.backBtn, { backgroundColor: colors.muted }]}>
            <Ionicons name={isRTL ? "arrow-forward" : "arrow-back"} size={20} color={colors.foreground} />
          </TouchableOpacity>
          <Text style={[styles.title, { color: colors.foreground }]}>{t.createInvoice}</Text>
          <View style={{ width: 40 }} />
        </View>
      </View>

      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: 130 }]} showsVerticalScrollIndicator={false}>
        {/* Customer Selection */}
        <Animated.View entering={FadeInDown.delay(60).springify()}>
          <Text style={[styles.sectionLabel, { color: colors.mutedForeground, textAlign: isRTL ? "right" : "left" }]}>
            CLIENT
          </Text>
          <TouchableOpacity
            style={[
              styles.selectorCard,
              {
                backgroundColor: selectedCustomer ? colors.card : colors.muted,
                borderColor: selectedCustomer ? colors.primary : colors.border,
                borderWidth: selectedCustomer ? 1.5 : 1,
              },
            ]}
            onPress={() => setShowCustomerSheet(true)}
          >
            <View style={[{ flexDirection: isRTL ? "row-reverse" : "row", alignItems: "center", gap: 12 }]}>
              {selectedCustomer ? (
                <View style={[styles.customerAvatar, { backgroundColor: getAvatarColor(selectedCustomer.name) }]}>
                  <Text style={styles.customerAvatarText}>
                    {selectedCustomer.name.split(" ").map((w) => w[0]).join("").substring(0, 2).toUpperCase()}
                  </Text>
                </View>
              ) : (
                <View style={[styles.customerAvatar, { backgroundColor: colors.secondary }]}>
                  <Ionicons name="person-add-outline" size={18} color={colors.primary} />
                </View>
              )}
              <View style={[{ flex: 1, alignItems: isRTL ? "flex-end" : "flex-start" }]}>
                <Text style={[styles.selectorTitle, { color: selectedCustomer ? colors.foreground : colors.mutedForeground }]}>
                  {selectedCustomer ? selectedCustomer.name : t.selectCustomer}
                </Text>
                {selectedCustomer ? (
                  <Text style={[styles.selectorSub, { color: colors.mutedForeground }]}>
                    {[selectedCustomer.phone, selectedCustomer.city].filter(Boolean).join(" · ")}
                  </Text>
                ) : null}
              </View>
              <Ionicons name="chevron-down" size={18} color={colors.mutedForeground} />
            </View>
          </TouchableOpacity>
        </Animated.View>

        {/* Products */}
        <Animated.View entering={FadeInDown.delay(120).springify()}>
          <View style={[{ flexDirection: isRTL ? "row-reverse" : "row", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }]}>
            <Text style={[styles.sectionLabel, { color: colors.mutedForeground }]}>ARTICLES ({cart.length})</Text>
            <TouchableOpacity
              style={[styles.addProductsBtn, { backgroundColor: colors.secondary, borderColor: colors.primary + "40" }]}
              onPress={() => setShowProductSheet(true)}
            >
              <Ionicons name="add" size={16} color={colors.primary} />
              <Text style={[styles.addProductsBtnText, { color: colors.primary }]}>{t.selectProducts}</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* Cart items */}
        {cart.length > 0 ? (
          <View style={styles.cartList}>
            {cart.map((item) => (
              <CartItemRow
                key={item.product.id}
                item={item}
                onUpdate={(q) => updateQuantity(item.product.id, q)}
                onRemove={() => setCart((prev) => prev.filter((i) => i.product.id !== item.product.id))}
              />
            ))}

            {/* Total card */}
            <Animated.View
              entering={FadeInDown.delay(100).springify()}
              style={[styles.totalCard, { backgroundColor: colors.primary }]}
            >
              <View style={[styles.decorCircle, { backgroundColor: "rgba(255,255,255,0.08)" }]} />
              <View style={[{ flexDirection: isRTL ? "row-reverse" : "row", alignItems: "center", justifyContent: "space-between" }]}>
                <Text style={styles.totalLabel}>{t.total}</Text>
                <Text style={styles.totalValue}>
                  {total.toFixed(2)} {currency}
                </Text>
              </View>
            </Animated.View>
          </View>
        ) : (
          <Animated.View
            entering={FadeInDown.delay(160).springify()}
            style={[styles.emptyCart, { backgroundColor: colors.card, borderColor: colors.border }]}
          >
            <View style={[styles.emptyCartIcon, { backgroundColor: colors.secondary }]}>
              <Feather name="shopping-cart" size={24} color={colors.primary} />
            </View>
            <Text style={[styles.emptyCartText, { color: colors.mutedForeground }]}>
              Aucun article sélectionné
            </Text>
          </Animated.View>
        )}
      </ScrollView>

      {/* Generate Button */}
      <View style={[styles.footer, { backgroundColor: colors.background, borderTopColor: colors.border, paddingBottom: insets.bottom + 16 }]}>
        <TouchableOpacity
          onPress={handleGenerate}
          disabled={generating}
          activeOpacity={0.85}
          style={[styles.generateBtn, { opacity: generating ? 0.7 : 1, backgroundColor: colors.primary }]}
        >
          <Ionicons name="receipt-outline" size={20} color="#fff" />
          <Text style={styles.generateBtnText}>
            {generating ? "Génération..." : t.generateInvoice}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Customer Sheet */}
      <Modal visible={showCustomerSheet} animationType="slide" presentationStyle="pageSheet" onRequestClose={() => setShowCustomerSheet(false)}>
        <View style={[styles.sheetContainer, { backgroundColor: colors.background }]}>
          <View style={[styles.sheetHeader, { borderBottomColor: colors.border, backgroundColor: colors.card, flexDirection: isRTL ? "row-reverse" : "row" }]}>
            <Text style={[styles.sheetTitle, { color: colors.foreground }]}>{t.selectCustomer}</Text>
            <TouchableOpacity onPress={() => setShowCustomerSheet(false)} style={[styles.closeBtn, { backgroundColor: colors.muted }]}>
              <Feather name="x" size={18} color={colors.foreground} />
            </TouchableOpacity>
          </View>
          <ScrollView>
            {customers.length === 0 ? (
              <View style={styles.sheetEmpty}>
                <Text style={[styles.sheetEmptyText, { color: colors.mutedForeground }]}>{t.noCustomers}</Text>
              </View>
            ) : (
              customers.map((customer, i) => (
                <TouchableOpacity
                  key={customer.id}
                  style={[
                    styles.sheetItem,
                    { borderBottomColor: colors.divider, flexDirection: isRTL ? "row-reverse" : "row" },
                    selectedCustomer?.id === customer.id && { backgroundColor: colors.secondary },
                  ]}
                  onPress={() => { setSelectedCustomer(customer); setShowCustomerSheet(false); Haptics.selectionAsync(); }}
                >
                  <View style={[styles.sheetAvatar, { backgroundColor: getAvatarColor(customer.name) }]}>
                    <Text style={styles.sheetAvatarText}>
                      {customer.name.split(" ").map((w) => w[0]).join("").substring(0, 2).toUpperCase()}
                    </Text>
                  </View>
                  <View style={[styles.sheetItemInfo, { alignItems: isRTL ? "flex-end" : "flex-start" }]}>
                    <Text style={[styles.sheetItemName, { color: colors.foreground }]}>{customer.name}</Text>
                    {customer.phone ? <Text style={[styles.sheetItemSub, { color: colors.mutedForeground }]}>{customer.phone}</Text> : null}
                  </View>
                  {selectedCustomer?.id === customer.id && (
                    <View style={[styles.checkBadge, { backgroundColor: colors.primary }]}>
                      <Ionicons name="checkmark" size={14} color="#fff" />
                    </View>
                  )}
                </TouchableOpacity>
              ))
            )}
          </ScrollView>
        </View>
      </Modal>

      {/* Products Sheet */}
      <Modal visible={showProductSheet} animationType="slide" presentationStyle="pageSheet" onRequestClose={() => setShowProductSheet(false)}>
        <View style={[styles.sheetContainer, { backgroundColor: colors.background }]}>
          <View style={[styles.sheetHeader, { borderBottomColor: colors.border, backgroundColor: colors.card, flexDirection: isRTL ? "row-reverse" : "row" }]}>
            <Text style={[styles.sheetTitle, { color: colors.foreground }]}>{t.selectProducts}</Text>
            <View style={[{ flexDirection: "row", alignItems: "center", gap: 10 }]}>
              {cart.length > 0 && (
                <View style={[styles.cartBadge, { backgroundColor: colors.primary }]}>
                  <Text style={styles.cartBadgeText}>{cart.length}</Text>
                </View>
              )}
              <TouchableOpacity onPress={() => setShowProductSheet(false)} style={[styles.closeBtn, { backgroundColor: colors.muted }]}>
                <Feather name="x" size={18} color={colors.foreground} />
              </TouchableOpacity>
            </View>
          </View>
          <ScrollView contentContainerStyle={{ paddingTop: 12, paddingBottom: 40 }}>
            {products.length === 0 ? (
              <View style={styles.sheetEmpty}>
                <Text style={[styles.sheetEmptyText, { color: colors.mutedForeground }]}>{t.noProducts}</Text>
              </View>
            ) : (
              products.map((product, i) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={i}
                  onEdit={() => {}}
                  onDelete={() => {}}
                  onSelect={() => toggleProduct(product)}
                  selected={cart.some((ci) => ci.product.id === product.id)}
                />
              ))
            )}
          </ScrollView>
        </View>
      </Modal>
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
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 17,
    fontFamily: "Inter_700Bold",
  },
  content: {
    padding: 16,
    gap: 16,
  },
  sectionLabel: {
    fontSize: 11,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.8,
    marginBottom: 10,
  },
  selectorCard: {
    borderRadius: 16,
    padding: 14,
  },
  customerAvatar: {
    width: 44,
    height: 44,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  customerAvatarText: {
    color: "#fff",
    fontSize: 15,
    fontFamily: "Inter_700Bold",
  },
  selectorTitle: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
  selectorSub: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    marginTop: 2,
  },
  addProductsBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  addProductsBtnText: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
  },
  cartList: {
    gap: 10,
  },
  cartItem: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 14,
  },
  cartItemIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  cartItemInfo: {
    flex: 1,
    gap: 2,
  },
  cartItemName: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
  cartItemUnit: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
  },
  cartItemRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  cartItemTotal: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
  },
  stepperRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  stepperBtn: {
    width: 28,
    height: 28,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  stepperValue: {
    fontSize: 16,
    fontFamily: "Inter_700Bold",
    minWidth: 24,
    textAlign: "center",
  },
  totalCard: {
    borderRadius: 16,
    padding: 20,
    overflow: "hidden",
  },
  decorCircle: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 60,
    top: -30,
    right: -30,
  },
  totalLabel: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 13,
    fontFamily: "Inter_500Medium",
  },
  totalValue: {
    color: "#fff",
    fontSize: 24,
    fontFamily: "Inter_700Bold",
  },
  emptyCart: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 32,
    alignItems: "center",
    gap: 12,
  },
  emptyCartIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyCartText: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 16,
    paddingTop: 12,
    borderTopWidth: 1,
  },
  generateBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
    paddingVertical: 16,
    gap: 10,
  },
  generateBtnText: {
    color: "#fff",
    fontSize: 16,
    fontFamily: "Inter_700Bold",
  },
  sheetContainer: { flex: 1 },
  sheetHeader: {
    padding: 16,
    borderBottomWidth: 1,
    alignItems: "center",
    justifyContent: "space-between",
  },
  sheetTitle: {
    fontSize: 17,
    fontFamily: "Inter_700Bold",
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  sheetItem: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    alignItems: "center",
    gap: 12,
  },
  sheetAvatar: {
    width: 44,
    height: 44,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  sheetAvatarText: {
    color: "#fff",
    fontSize: 15,
    fontFamily: "Inter_700Bold",
  },
  sheetItemInfo: {
    flex: 1,
    gap: 2,
  },
  sheetItemName: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
  sheetItemSub: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
  },
  checkBadge: {
    width: 26,
    height: 26,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  cartBadge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  cartBadgeText: {
    color: "#fff",
    fontSize: 12,
    fontFamily: "Inter_700Bold",
  },
  sheetEmpty: {
    alignItems: "center",
    paddingTop: 60,
    gap: 12,
  },
  sheetEmptyText: {
    fontSize: 16,
    fontFamily: "Inter_400Regular",
  },
});
