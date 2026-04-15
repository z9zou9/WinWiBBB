import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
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
import { ManageCategoriesModal } from "@/components/ManageCategoriesModal";
import { ProductCard } from "@/components/ProductCard";
import { ProductFormModal } from "@/components/ProductFormModal";
import { useCategories } from "@/context/CategoriesContext";
import { Product, useProducts } from "@/context/ProductsContext";
import { useLanguage } from "@/context/LanguageContext";
import { useColors } from "@/hooks/useColors";

export default function ProductsScreen() {
  const colors = useColors();
  const { t, isRTL } = useLanguage();
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();
  const { categories } = useCategories();
  const insets = useSafeAreaInsets();

  const [search, setSearch] = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [editTarget, setEditTarget] = useState<Product | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [showManageCategories, setShowManageCategories] = useState(false);

  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;

  const filtered = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = !selectedCategoryId || p.categoryId === selectedCategoryId;
    return matchesSearch && matchesCategory;
  });

  const handleSave = async (values: { name: string; price: string; description: string; imageUri?: string; categoryId?: string }) => {
    if (!values.name?.trim()) return;
    const priceNum = parseFloat(values.price) || 0;
    if (editTarget) {
      await updateProduct(editTarget.id, {
        name: values.name,
        price: priceNum,
        description: values.description || "",
        imageUri: values.imageUri !== undefined ? values.imageUri : editTarget.imageUri,
        categoryId: values.categoryId,
      });
      setEditTarget(null);
    } else {
      await addProduct({
        name: values.name,
        price: priceNum,
        description: values.description || "",
        imageUri: values.imageUri,
        categoryId: values.categoryId,
      });
      setShowAdd(false);
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    await deleteProduct(deleteTarget);
    setDeleteTarget(null);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
  };

  return (
    <ScreenTransition>
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.border, paddingTop: topPad + 8 }]}>
        <View style={[styles.headerRow, { flexDirection: isRTL ? "row-reverse" : "row" }]}>
          <View>
            <Text style={[styles.headerLabel, { color: colors.mutedForeground }]}>
              {products.length} {t.totalProducts}
            </Text>
            <Text style={[styles.title, { color: colors.foreground }]}>{t.products}</Text>
          </View>
          <View style={[styles.headerActions, { flexDirection: isRTL ? "row-reverse" : "row" }]}>
            <GlassButton
              icon={<Ionicons name="grid-outline" size={18} color={colors.primary} />}
              onPress={() => setShowManageCategories(true)}
              accentColor={colors.primary}
              size="sm"
              style={{ width: 44, height: 44, alignItems: "center", justifyContent: "center" }}
            />
            <GlassButton
              icon={<Ionicons name="add" size={20} color={colors.primary} />}
              onPress={() => setShowAdd(true)}
              accentColor={colors.primary}
              size="sm"
              style={{ width: 44, height: 44, alignItems: "center", justifyContent: "center" }}
            />
          </View>
        </View>

        {/* Category filter chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={[styles.chipRow, { flexDirection: isRTL ? "row-reverse" : "row" }]}
        >
          {/* All chip */}
          <TouchableOpacity
            onPress={() => setSelectedCategoryId(null)}
            style={[
              styles.chip,
              {
                backgroundColor: !selectedCategoryId ? colors.primary : colors.muted,
                borderColor: !selectedCategoryId ? colors.primary : colors.border,
              },
            ]}
          >
            <Text style={[styles.chipText, { color: !selectedCategoryId ? colors.background : colors.mutedForeground }]}>
              {t.allCategories}
            </Text>
          </TouchableOpacity>

          {/* Category chips */}
          {categories.map((cat) => {
            const active = selectedCategoryId === cat.id;
            const count = products.filter((p) => p.categoryId === cat.id).length;
            return (
              <TouchableOpacity
                key={cat.id}
                onPress={() => setSelectedCategoryId(active ? null : cat.id)}
                style={[
                  styles.chip,
                  {
                    backgroundColor: active ? cat.color + "22" : colors.muted,
                    borderColor: active ? cat.color : colors.border,
                    flexDirection: isRTL ? "row-reverse" : "row",
                  },
                ]}
              >
                <Ionicons name={cat.icon as any} size={12} color={active ? cat.color : colors.mutedForeground} />
                <Text style={[styles.chipText, { color: active ? cat.color : colors.mutedForeground }]}>
                  {cat.name}
                </Text>
                {count > 0 && (
                  <View style={[styles.chipCount, { backgroundColor: active ? cat.color : colors.border }]}>
                    <Text style={[styles.chipCountText, { color: active ? "#fff" : colors.mutedForeground }]}>{count}</Text>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Search */}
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
              <Ionicons name="cube-outline" size={32} color={colors.primary} />
            </View>
            <Text style={[styles.emptyTitle, { color: colors.foreground }]}>
              {products.length === 0 ? t.noProducts : "Aucun résultat"}
            </Text>
            {products.length === 0 && (
              <TouchableOpacity
                style={[styles.emptyBtn, { backgroundColor: colors.primary }]}
                onPress={() => setShowAdd(true)}
              >
                <Text style={styles.emptyBtnText}>{t.addProduct}</Text>
              </TouchableOpacity>
            )}
          </Animated.View>
        ) : (
          filtered.map((product, i) => (
            <ProductCard
              key={product.id}
              product={product}
              index={i}
              onEdit={() => setEditTarget(product)}
              onDelete={() => setDeleteTarget(product.id)}
            />
          ))
        )}
      </ScrollView>

      <ProductFormModal
        visible={showAdd || editTarget !== null}
        title={editTarget ? t.editProduct : t.addProduct}
        initialValues={
          editTarget
            ? {
                name: editTarget.name,
                price: String(editTarget.price),
                description: editTarget.description,
                imageUri: editTarget.imageUri,
                categoryId: editTarget.categoryId,
              }
            : {}
        }
        onSave={handleSave}
        onClose={() => { setShowAdd(false); setEditTarget(null); }}
      />

      <ManageCategoriesModal
        visible={showManageCategories}
        onClose={() => setShowManageCategories(false)}
      />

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
  headerActions: {
    gap: 8,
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
  chipRow: {
    gap: 8,
    paddingVertical: 2,
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 12,
    fontFamily: "Inter_500Medium",
  },
  chipCount: {
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
  },
  chipCountText: {
    fontSize: 10,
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
