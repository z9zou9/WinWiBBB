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
    scale.value = withSequence(withSpring(0.85), withSpring(1));
    const next = Math.max(1, item.quantity + delta);
    onUpdate(next);
    Haptics.selectionAsync();
  };

  return (
    <Animated.View style={[animStyle, styles.stepperRow]}>
      <TouchableOpacity
        onPress={() => handleChange(-1)}
        style={[styles.stepperBtn, { backgroundColor: colors.muted }]}
      >
        <Feather name="minus" size={16} color={colors.foreground} />
      </TouchableOpacity>
      <Text style={[styles.stepperValue, { color: colors.foreground }]}>{item.quantity}</Text>
      <TouchableOpacity
        onPress={() => handleChange(1)}
        style={[styles.stepperBtn, { backgroundColor: colors.primary }]}
      >
        <Feather name="plus" size={16} color="#fff" />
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
      entering={FadeInDown.springify()}
      style={[styles.cartItem, { backgroundColor: colors.card, borderColor: colors.border, flexDirection: isRTL ? "row-reverse" : "row" }]}
    >
      <View style={[styles.cartItemInfo, { alignItems: isRTL ? "flex-end" : "flex-start" }]}>
        <Text style={[styles.cartItemName, { color: colors.foreground }]} numberOfLines={1}>{item.product.name}</Text>
        <Text style={[styles.cartItemPrice, { color: colors.primary }]}>
          {(item.product.price * item.quantity).toFixed(2)} {currency}
        </Text>
      </View>
      <View style={styles.cartItemRight}>
        <QuantityStepper item={item} onUpdate={onUpdate} />
        <TouchableOpacity onPress={onRemove} style={[styles.removeBtn, { backgroundColor: colors.destructive + "18" }]}>
          <Feather name="x" size={14} color={colors.destructive} />
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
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
    setCart((prev) =>
      prev.map((i) => (i.product.id === productId ? { ...i, quantity: q } : i))
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((i) => i.product.id !== productId));
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handleGenerate = async () => {
    if (!selectedCustomer) {
      Alert.alert("", t.noCustomerSelected);
      return;
    }
    if (cart.length === 0) {
      Alert.alert("", t.noProductsSelected);
      return;
    }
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
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name={isRTL ? "arrow-forward" : "arrow-back"} size={22} color={colors.foreground} />
          </TouchableOpacity>
          <Text style={[styles.title, { color: colors.foreground }]}>{t.createInvoice}</Text>
          <View style={{ width: 36 }} />
        </View>
      </View>

      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: 120 }]} showsVerticalScrollIndicator={false}>
        {/* Customer Selection */}
        <Text style={[styles.sectionLabel, { color: colors.mutedForeground, textAlign: isRTL ? "right" : "left" }]}>
          {t.selectCustomer}
        </Text>
        <TouchableOpacity
          style={[styles.selectorBtn, { backgroundColor: colors.card, borderColor: selectedCustomer ? colors.primary : colors.border, borderWidth: selectedCustomer ? 2 : 1 }]}
          onPress={() => setShowCustomerSheet(true)}
        >
          <View style={[styles.selectorContent, { flexDirection: isRTL ? "row-reverse" : "row" }]}>
            <View style={[styles.selectorIcon, { backgroundColor: selectedCustomer ? colors.primary : colors.muted }]}>
              <Ionicons name="person" size={18} color={selectedCustomer ? "#fff" : colors.mutedForeground} />
            </View>
            <Text style={[styles.selectorText, { color: selectedCustomer ? colors.foreground : colors.mutedForeground }]}>
              {selectedCustomer ? selectedCustomer.name : t.selectCustomer}
            </Text>
            <Ionicons name="chevron-down" size={18} color={colors.mutedForeground} />
          </View>
          {selectedCustomer && (
            <Text style={[styles.selectorSub, { color: colors.mutedForeground, textAlign: isRTL ? "right" : "left" }]}>
              {selectedCustomer.phone} {selectedCustomer.city ? `• ${selectedCustomer.city}` : ""}
            </Text>
          )}
        </TouchableOpacity>

        {/* Products Section */}
        <Text style={[styles.sectionLabel, { color: colors.mutedForeground, textAlign: isRTL ? "right" : "left", marginTop: 8 }]}>
          {t.selectProducts}
        </Text>
        <TouchableOpacity
          style={[styles.addProductsBtn, { borderColor: colors.primary, backgroundColor: colors.primary + "12" }]}
          onPress={() => setShowProductSheet(true)}
        >
          <Ionicons name="add-circle" size={20} color={colors.primary} />
          <Text style={[styles.addProductsBtnText, { color: colors.primary }]}>{t.selectProducts}</Text>
        </TouchableOpacity>

        {/* Cart */}
        {cart.length > 0 && (
          <View style={styles.cartSection}>
            {cart.map((item) => (
              <CartItemRow
                key={item.product.id}
                item={item}
                onUpdate={(q) => updateQuantity(item.product.id, q)}
                onRemove={() => removeFromCart(item.product.id)}
              />
            ))}

            {/* Total */}
            <View style={[styles.totalRow, { borderTopColor: colors.border, flexDirection: isRTL ? "row-reverse" : "row" }]}>
              <Text style={[styles.totalLabel, { color: colors.foreground }]}>{t.total}</Text>
              <Text style={[styles.totalValue, { color: colors.primary }]}>
                {total.toFixed(2)} {currency}
              </Text>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Generate Button */}
      <View style={[styles.footer, { backgroundColor: colors.background, borderTopColor: colors.border, paddingBottom: insets.bottom + 16 }]}>
        <TouchableOpacity
          style={[styles.generateBtn, { backgroundColor: colors.primary, opacity: generating ? 0.7 : 1 }]}
          onPress={handleGenerate}
          disabled={generating}
        >
          <Ionicons name="receipt-outline" size={20} color="#fff" />
          <Text style={styles.generateBtnText}>{generating ? "..." : t.generateInvoice}</Text>
        </TouchableOpacity>
      </View>

      {/* Customer Bottom Sheet */}
      <Modal visible={showCustomerSheet} animationType="slide" presentationStyle="pageSheet" onRequestClose={() => setShowCustomerSheet(false)}>
        <View style={[styles.sheetContainer, { backgroundColor: colors.background }]}>
          <View style={[styles.sheetHeader, { borderBottomColor: colors.border, flexDirection: isRTL ? "row-reverse" : "row" }]}>
            <Text style={[styles.sheetTitle, { color: colors.foreground }]}>{t.selectCustomer}</Text>
            <TouchableOpacity onPress={() => setShowCustomerSheet(false)}>
              <Feather name="x" size={22} color={colors.foreground} />
            </TouchableOpacity>
          </View>
          <ScrollView>
            {customers.length === 0 ? (
              <View style={styles.sheetEmpty}>
                <Text style={[styles.sheetEmptyText, { color: colors.mutedForeground }]}>{t.noCustomers}</Text>
              </View>
            ) : (
              customers.map((customer) => (
                <TouchableOpacity
                  key={customer.id}
                  style={[
                    styles.sheetItem,
                    { borderBottomColor: colors.border, flexDirection: isRTL ? "row-reverse" : "row" },
                    selectedCustomer?.id === customer.id && { backgroundColor: colors.primary + "12" },
                  ]}
                  onPress={() => { setSelectedCustomer(customer); setShowCustomerSheet(false); Haptics.selectionAsync(); }}
                >
                  <View style={[styles.customerInitials, { backgroundColor: colors.primary }]}>
                    <Text style={styles.initialsText}>
                      {customer.name.split(" ").map((w) => w[0]).join("").substring(0, 2).toUpperCase()}
                    </Text>
                  </View>
                  <View style={[styles.sheetItemInfo, { alignItems: isRTL ? "flex-end" : "flex-start" }]}>
                    <Text style={[styles.sheetItemName, { color: colors.foreground }]}>{customer.name}</Text>
                    {customer.phone ? <Text style={[styles.sheetItemSub, { color: colors.mutedForeground }]}>{customer.phone}</Text> : null}
                  </View>
                  {selectedCustomer?.id === customer.id && (
                    <Ionicons name="checkmark-circle" size={22} color={colors.primary} />
                  )}
                </TouchableOpacity>
              ))
            )}
          </ScrollView>
        </View>
      </Modal>

      {/* Products Bottom Sheet */}
      <Modal visible={showProductSheet} animationType="slide" presentationStyle="pageSheet" onRequestClose={() => setShowProductSheet(false)}>
        <View style={[styles.sheetContainer, { backgroundColor: colors.background }]}>
          <View style={[styles.sheetHeader, { borderBottomColor: colors.border, flexDirection: isRTL ? "row-reverse" : "row" }]}>
            <Text style={[styles.sheetTitle, { color: colors.foreground }]}>{t.selectProducts}</Text>
            <TouchableOpacity onPress={() => setShowProductSheet(false)}>
              <Feather name="x" size={22} color={colors.foreground} />
            </TouchableOpacity>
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
    width: 36,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
  },
  content: {
    padding: 16,
    gap: 12,
  },
  sectionLabel: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: -4,
  },
  selectorBtn: {
    borderRadius: 16,
    padding: 14,
    gap: 6,
  },
  selectorContent: {
    alignItems: "center",
    gap: 10,
  },
  selectorIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  selectorText: {
    flex: 1,
    fontSize: 15,
    fontFamily: "Inter_500Medium",
  },
  selectorSub: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    paddingLeft: 46,
  },
  addProductsBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
    borderWidth: 1.5,
    paddingVertical: 14,
    gap: 8,
  },
  addProductsBtnText: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
  cartSection: {
    gap: 10,
    marginTop: 4,
  },
  cartItem: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 12,
    alignItems: "center",
    gap: 8,
  },
  cartItemInfo: {
    flex: 1,
    gap: 2,
  },
  cartItemName: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
  cartItemPrice: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
  },
  cartItemRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  stepperRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  stepperBtn: {
    width: 30,
    height: 30,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },
  stepperValue: {
    fontSize: 16,
    fontFamily: "Inter_700Bold",
    minWidth: 24,
    textAlign: "center",
  },
  removeBtn: {
    width: 28,
    height: 28,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  totalRow: {
    borderTopWidth: 1,
    paddingTop: 14,
    alignItems: "center",
    justifyContent: "space-between",
  },
  totalLabel: {
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
  },
  totalValue: {
    fontSize: 22,
    fontFamily: "Inter_700Bold",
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
  sheetContainer: {
    flex: 1,
  },
  sheetHeader: {
    padding: 16,
    borderBottomWidth: 1,
    alignItems: "center",
    justifyContent: "space-between",
  },
  sheetTitle: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
  },
  sheetItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    gap: 12,
  },
  customerInitials: {
    width: 44,
    height: 44,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  initialsText: {
    color: "#fff",
    fontSize: 16,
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
  sheetEmpty: {
    alignItems: "center",
    paddingTop: 60,
  },
  sheetEmptyText: {
    fontSize: 16,
    fontFamily: "Inter_400Regular",
  },
});
