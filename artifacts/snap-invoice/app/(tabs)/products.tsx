import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import * as ImagePicker from "expo-image-picker";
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
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { DeleteConfirmSheet } from "@/components/DeleteConfirmSheet";
import { FormModal } from "@/components/FormModal";
import { ProductCard } from "@/components/ProductCard";
import { Product, useProducts } from "@/context/ProductsContext";
import { useLanguage } from "@/context/LanguageContext";
import { useColors } from "@/hooks/useColors";

export default function ProductsScreen() {
  const colors = useColors();
  const { t, isRTL } = useLanguage();
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();
  const insets = useSafeAreaInsets();

  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [editTarget, setEditTarget] = useState<Product | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [pendingImageUri, setPendingImageUri] = useState<string | undefined>();

  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase())
  );

  const fields = [
    { key: "name", label: t.name, placeholder: t.name },
    { key: "price", label: t.price, placeholder: "0.00", keyboardType: "numeric" as const },
    { key: "description", label: t.description, placeholder: t.description, multiline: true },
  ];

  const handlePickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      quality: 0.7,
      allowsEditing: true,
      aspect: [1, 1],
    });
    if (!result.canceled && result.assets[0]) {
      setPendingImageUri(result.assets[0].uri);
    }
  };

  const handleSave = async (values: Record<string, string>) => {
    if (!values.name?.trim()) return;
    const priceNum = parseFloat(values.price) || 0;
    if (editTarget) {
      await updateProduct(editTarget.id, {
        name: values.name,
        price: priceNum,
        description: values.description || "",
        imageUri: pendingImageUri !== undefined ? pendingImageUri : editTarget.imageUri,
      });
      setEditTarget(null);
    } else {
      await addProduct({
        name: values.name,
        price: priceNum,
        description: values.description || "",
        imageUri: pendingImageUri,
      });
      setShowAdd(false);
    }
    setPendingImageUri(undefined);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    await deleteProduct(deleteTarget);
    setDeleteTarget(null);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
  };

  const openEdit = (product: Product) => {
    setPendingImageUri(undefined);
    setEditTarget(product);
  };

  const openAdd = () => {
    setPendingImageUri(undefined);
    setShowAdd(true);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.border, paddingTop: topPad + 8 }]}>
        <View style={[styles.headerRow, { flexDirection: isRTL ? "row-reverse" : "row" }]}>
          <Text style={[styles.title, { color: colors.foreground }]}>{t.products}</Text>
          <TouchableOpacity
            style={[styles.addBtn, { backgroundColor: colors.primary }]}
            onPress={openAdd}
          >
            <Ionicons name="add" size={20} color="#fff" />
            <Text style={styles.addBtnText}>{t.addProduct}</Text>
          </TouchableOpacity>
        </View>
        <TextInput
          style={[
            styles.searchInput,
            {
              backgroundColor: colors.muted,
              color: colors.foreground,
              borderColor: colors.border,
              textAlign: isRTL ? "right" : "left",
            },
          ]}
          placeholder={t.search}
          placeholderTextColor={colors.mutedForeground}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <ScrollView
        contentContainerStyle={[styles.list, { paddingBottom: Platform.OS === "web" ? 100 : 100 }]}
        showsVerticalScrollIndicator={false}
      >
        {filtered.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="cube-outline" size={48} color={colors.mutedForeground} />
            <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
              {products.length === 0 ? t.noProducts : t.search}
            </Text>
          </View>
        ) : (
          filtered.map((product, i) => (
            <ProductCard
              key={product.id}
              product={product}
              index={i}
              onEdit={() => openEdit(product)}
              onDelete={() => setDeleteTarget(product.id)}
            />
          ))
        )}
      </ScrollView>

      <FormModal
        visible={showAdd || editTarget !== null}
        title={editTarget ? t.editProduct : t.addProduct}
        fields={fields}
        initialValues={
          editTarget
            ? { name: editTarget.name, price: String(editTarget.price), description: editTarget.description }
            : {}
        }
        onSave={handleSave}
        onClose={() => { setShowAdd(false); setEditTarget(null); setPendingImageUri(undefined); }}
        imageUri={pendingImageUri !== undefined ? pendingImageUri : editTarget?.imageUri}
        onPickImage={handlePickImage}
      />

      <DeleteConfirmSheet
        visible={deleteTarget !== null}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: 16,
    paddingBottom: 14,
    borderBottomWidth: 1,
    gap: 12,
  },
  headerRow: {
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    fontSize: 24,
    fontFamily: "Inter_700Bold",
  },
  addBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 24,
  },
  addBtnText: {
    color: "#fff",
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
  },
  searchInput: {
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    fontFamily: "Inter_400Regular",
  },
  list: {
    paddingTop: 16,
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 80,
    gap: 12,
  },
  emptyText: {
    fontSize: 16,
    fontFamily: "Inter_400Regular",
  },
});
