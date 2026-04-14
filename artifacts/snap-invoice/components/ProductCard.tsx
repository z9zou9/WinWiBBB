import { Feather } from "@expo/vector-icons";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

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

  return (
    <Animated.View entering={FadeInDown.delay(index * 80).springify()}>
      <TouchableOpacity
        style={[
          styles.card,
          {
            backgroundColor: selected ? colors.primary + "12" : colors.card,
            borderColor: selected ? colors.primary : colors.border,
            borderWidth: selected ? 2 : 1,
          },
        ]}
        onPress={onSelect}
        activeOpacity={onSelect ? 0.7 : 1}
      >
        <View style={[styles.row, { flexDirection: isRTL ? "row-reverse" : "row" }]}>
          <View style={[styles.imgContainer, { backgroundColor: colors.muted }]}>
            {product.imageUri ? (
              <Image source={{ uri: product.imageUri }} style={styles.img} resizeMode="cover" />
            ) : (
              <Feather name="package" size={24} color={colors.mutedForeground} />
            )}
          </View>
          <View style={[styles.info, { alignItems: isRTL ? "flex-end" : "flex-start" }]}>
            <Text style={[styles.name, { color: colors.foreground }]} numberOfLines={1}>{product.name}</Text>
            {product.description ? (
              <Text style={[styles.desc, { color: colors.mutedForeground }]} numberOfLines={1}>
                {product.description}
              </Text>
            ) : null}
            <Text style={[styles.price, { color: colors.primary }]}>
              {product.price.toFixed(2)} {currency}
            </Text>
          </View>
          {!onSelect && (
            <View style={[styles.actions, { flexDirection: isRTL ? "row-reverse" : "row" }]}>
              <TouchableOpacity onPress={onEdit} style={[styles.actionBtn, { backgroundColor: colors.muted }]}>
                <Feather name="edit-2" size={16} color={colors.primary} />
              </TouchableOpacity>
              <TouchableOpacity onPress={onDelete} style={[styles.actionBtn, { backgroundColor: colors.destructive + "18" }]}>
                <Feather name="trash-2" size={16} color={colors.destructive} />
              </TouchableOpacity>
            </View>
          )}
          {selected && (
            <View style={[styles.checkCircle, { backgroundColor: colors.primary }]}>
              <Feather name="check" size={14} color="#fff" />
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
  },
  row: {
    alignItems: "center",
    gap: 12,
  },
  imgContainer: {
    width: 52,
    height: 52,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  img: {
    width: 52,
    height: 52,
  },
  info: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
  desc: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
  },
  price: {
    fontSize: 15,
    fontFamily: "Inter_700Bold",
  },
  actions: {
    gap: 8,
  },
  actionBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  checkCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
});
