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
    <Animated.View entering={FadeInDown.delay(index * 70).springify()}>
      <TouchableOpacity
        style={[
          styles.card,
          {
            backgroundColor: selected ? colors.primary + "0E" : colors.card,
            borderColor: selected ? colors.primary : colors.border,
            borderWidth: selected ? 1.5 : 1,
          },
        ]}
        onPress={onSelect}
        activeOpacity={onSelect ? 0.65 : 1}
      >
        <View style={[styles.row, { flexDirection: isRTL ? "row-reverse" : "row" }]}>
          {/* Image / icon */}
          <View style={[styles.imgBox, { backgroundColor: selected ? colors.secondary : colors.muted }]}>
            {product.imageUri ? (
              <Image source={{ uri: product.imageUri }} style={styles.img} resizeMode="cover" />
            ) : (
              <Feather name="package" size={20} color={selected ? colors.primary : colors.mutedForeground} />
            )}
          </View>

          {/* Info */}
          <View style={[styles.info, { alignItems: isRTL ? "flex-end" : "flex-start" }]}>
            <Text style={[styles.name, { color: colors.foreground }]} numberOfLines={1}>
              {product.name}
            </Text>
            {product.description ? (
              <Text style={[styles.desc, { color: colors.mutedForeground }]} numberOfLines={1}>
                {product.description}
              </Text>
            ) : null}
            <View style={[styles.priceTag, { backgroundColor: selected ? colors.primary : colors.secondary }]}>
              <Text style={[styles.priceText, { color: selected ? "#fff" : colors.primary }]}>
                {product.price.toFixed(2)} {currency}
              </Text>
            </View>
          </View>

          {/* Actions or check */}
          {onSelect ? (
            <View style={[styles.checkCircle, { backgroundColor: selected ? colors.primary : colors.muted }]}>
              <Feather name="check" size={14} color={selected ? "#fff" : colors.mutedForeground} />
            </View>
          ) : (
            <View style={[styles.actionsCol, { alignItems: isRTL ? "flex-start" : "flex-end" }]}>
              <TouchableOpacity onPress={onEdit} style={[styles.actionBtn, { backgroundColor: colors.secondary }]}>
                <Feather name="edit-2" size={14} color={colors.primary} />
              </TouchableOpacity>
              <TouchableOpacity onPress={onDelete} style={[styles.actionBtn, { backgroundColor: colors.destructive + "15" }]}>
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
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  row: {
    alignItems: "center",
    gap: 12,
  },
  imgBox: {
    width: 50,
    height: 50,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  img: {
    width: 50,
    height: 50,
  },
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
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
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
    width: 28,
    height: 28,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },
});
