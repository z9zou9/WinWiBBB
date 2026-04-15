import { Feather, Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Animated, {
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
} from "react-native-reanimated";

import { useCategories } from "@/context/CategoriesContext";
import { Product } from "@/context/ProductsContext";
import { useLanguage } from "@/context/LanguageContext";
import { useSettings } from "@/context/SettingsContext";
import { useColors } from "@/hooks/useColors";

interface ProductCardProps {
  product: Product;
  onEdit: () => void;
  onDelete: () => void;
  onSelect?: () => void;
  selected?: boolean;
  index?: number;
}

export function ProductCard({ product, onEdit, onDelete, onSelect, selected, index = 0 }: ProductCardProps) {
  const colors = useColors();
  const { isRTL } = useLanguage();
  const { currency } = useSettings();
  const { getCategory } = useCategories();
  const category = product.categoryId ? getCategory(product.categoryId) : undefined;
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = () => {
    if (!onSelect) return;
    scale.value = withSequence(
      withSpring(0.94, { damping: 12, stiffness: 220 }),
      withSpring(1.03, { damping: 12 }),
      withSpring(1, { damping: 14 })
    );
    onSelect();
  };

  return (
    <Animated.View entering={FadeInDown.delay(index * 60).springify()} style={animStyle}>
      <TouchableOpacity
        style={[
          styles.card,
          {
            backgroundColor: selected ? colors.primary + "18" : colors.card,
            borderColor: selected ? colors.primary : colors.border,
            borderWidth: selected ? 1.5 : 1,
          },
        ]}
        onPress={handlePress}
        activeOpacity={onSelect ? 1 : 1}
      >
        <View style={[styles.row, { flexDirection: isRTL ? "row-reverse" : "row" }]}>
          <View style={[styles.imgBox, {
            backgroundColor: selected ? colors.primary + "22" : colors.muted,
            borderColor: selected ? colors.primary + "55" : colors.border,
            borderWidth: 1,
          }]}>
            {product.imageUri ? (
              <Image source={{ uri: product.imageUri }} style={styles.img} resizeMode="cover" />
            ) : (
              <Feather name="package" size={20} color={selected ? colors.primary : colors.mutedForeground} />
            )}
          </View>

          <View style={[styles.info, { alignItems: isRTL ? "flex-end" : "flex-start" }]}>
            <Text style={[styles.name, { color: colors.foreground }]} numberOfLines={1}>
              {product.name}
            </Text>
            {category && (
              <View style={[styles.catBadge, { backgroundColor: category.color + "22", flexDirection: isRTL ? "row-reverse" : "row" }]}>
                <Ionicons name={category.icon as any} size={10} color={category.color} />
                <Text style={[styles.catBadgeText, { color: category.color }]}>{category.name}</Text>
              </View>
            )}
            {product.description ? (
              <Text style={[styles.desc, { color: colors.mutedForeground }]} numberOfLines={1}>
                {product.description}
              </Text>
            ) : null}
            <View style={[styles.priceTag, {
              backgroundColor: selected ? colors.primary : colors.secondary,
            }]}>
              <Text style={[styles.priceText, { color: selected ? "#fff" : colors.secondaryForeground }]}>
                {product.price.toFixed(2)} {currency}
              </Text>
            </View>
          </View>

          {onSelect ? (
            <View style={[styles.checkCircle, {
              backgroundColor: selected ? colors.primary : colors.muted,
              borderColor: selected ? colors.primary : colors.border,
              borderWidth: 1,
            }]}>
              <Feather name="check" size={14} color={selected ? "#fff" : colors.mutedForeground} />
            </View>
          ) : (
            <View style={styles.actionsCol}>
              <TouchableOpacity onPress={onEdit} style={[styles.actionBtn, { backgroundColor: colors.primary + "22", borderColor: colors.primary + "40", borderWidth: 1 }]}>
                <Feather name="edit-2" size={14} color={colors.primary} />
              </TouchableOpacity>
              <TouchableOpacity onPress={onDelete} style={[styles.actionBtn, { backgroundColor: colors.destructive + "22", borderColor: colors.destructive + "40", borderWidth: 1 }]}>
                <Feather name="trash-2" size={14} color={colors.destructive} />
              </TouchableOpacity>
            </View>
          )}
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 14,
    marginHorizontal: 16,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 3,
  },
  row: {
    alignItems: "center",
    gap: 12,
  },
  imgBox: {
    width: 52,
    height: 52,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  img: { width: 52, height: 52 },
  info: {
    flex: 1,
    gap: 4,
  },
  name: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
  desc: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
  },
  priceTag: {
    alignSelf: "flex-start",
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 7,
    marginTop: 2,
  },
  priceText: {
    fontSize: 12,
    fontFamily: "Inter_700Bold",
  },
  actionsCol: {
    gap: 8,
  },
  actionBtn: {
    width: 32,
    height: 32,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },
  checkCircle: {
    width: 30,
    height: 30,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },
  catBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
    alignSelf: "flex-start",
  },
  catBadgeText: {
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
  },
});
