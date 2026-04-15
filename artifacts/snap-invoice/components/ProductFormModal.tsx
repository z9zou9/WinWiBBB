import { Feather, Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import React, { useEffect, useState } from "react";
import {
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { useCategories } from "@/context/CategoriesContext";
import { Product } from "@/context/ProductsContext";
import { useLanguage } from "@/context/LanguageContext";
import { useColors } from "@/hooks/useColors";

export interface ProductFormValues {
  name: string;
  price: string;
  description: string;
  imageUri?: string;
  categoryId?: string;
}

interface ProductFormModalProps {
  visible: boolean;
  title: string;
  initialValues?: Partial<ProductFormValues>;
  onSave: (values: ProductFormValues) => void;
  onClose: () => void;
}

export function ProductFormModal({
  visible,
  title,
  initialValues = {},
  onSave,
  onClose,
}: ProductFormModalProps) {
  const colors = useColors();
  const { t, isRTL } = useLanguage();
  const { categories } = useCategories();

  const [name, setName] = useState(initialValues.name || "");
  const [price, setPrice] = useState(initialValues.price || "");
  const [description, setDescription] = useState(initialValues.description || "");
  const [imageUri, setImageUri] = useState<string | undefined>(initialValues.imageUri);
  const [categoryId, setCategoryId] = useState<string | undefined>(initialValues.categoryId);

  useEffect(() => {
    if (visible) {
      setName(initialValues.name || "");
      setPrice(initialValues.price || "");
      setDescription(initialValues.description || "");
      setImageUri(initialValues.imageUri);
      setCategoryId(initialValues.categoryId);
    }
  }, [visible]);

  const handlePickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      quality: 0.7,
      allowsEditing: true,
      aspect: [1, 1],
    });
    if (!result.canceled && result.assets[0]) {
      setImageUri(result.assets[0].uri);
    }
  };

  const handleSave = () => {
    if (!name.trim()) return;
    onSave({ name: name.trim(), price, description, imageUri, categoryId });
  };

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
      <KeyboardAvoidingView
        style={[styles.container, { backgroundColor: colors.background }]}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        {/* Header */}
        <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
          <View style={[styles.headerRow, { flexDirection: isRTL ? "row-reverse" : "row" }]}>
            <TouchableOpacity onPress={onClose} style={[styles.closeBtn, { backgroundColor: colors.muted }]}>
              <Feather name="x" size={18} color={colors.foreground} />
            </TouchableOpacity>
            <Text style={[styles.title, { color: colors.foreground }]}>{title}</Text>
            <TouchableOpacity
              onPress={handleSave}
              style={[styles.saveBtn, { backgroundColor: colors.primary }]}
            >
              <Text style={[styles.saveBtnText, { color: colors.background }]}>{t.save}</Text>
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          {/* Image picker */}
          <TouchableOpacity
            onPress={handlePickImage}
            style={[styles.imagePicker, { borderColor: colors.border, backgroundColor: colors.muted }]}
          >
            {imageUri ? (
              <Image source={{ uri: imageUri }} style={styles.previewImage} resizeMode="cover" />
            ) : (
              <View style={styles.imagePlaceholder}>
                <View style={[styles.cameraIcon, { backgroundColor: colors.secondary }]}>
                  <Feather name="camera" size={20} color={colors.primary} />
                </View>
                <Text style={[styles.imagePlaceholderText, { color: colors.mutedForeground }]}>
                  Ajouter photo
                </Text>
              </View>
            )}
          </TouchableOpacity>

          {/* Category picker */}
          <View style={styles.fieldContainer}>
            <Text style={[styles.label, { color: colors.mutedForeground, textAlign: isRTL ? "right" : "left" }]}>
              {t.category.toUpperCase()}
            </Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll} contentContainerStyle={styles.categoryChips}>
              {/* No category chip */}
              <TouchableOpacity
                onPress={() => setCategoryId(undefined)}
                style={[
                  styles.categoryChip,
                  {
                    backgroundColor: !categoryId ? colors.foreground + "15" : colors.card,
                    borderColor: !categoryId ? colors.foreground + "60" : colors.border,
                  },
                ]}
              >
                <Ionicons name="close-circle-outline" size={14} color={!categoryId ? colors.foreground : colors.mutedForeground} />
                <Text style={[styles.categoryChipText, { color: !categoryId ? colors.foreground : colors.mutedForeground }]}>
                  {t.noCategory}
                </Text>
              </TouchableOpacity>
              {/* Category chips */}
              {categories.map((cat) => {
                const active = categoryId === cat.id;
                return (
                  <TouchableOpacity
                    key={cat.id}
                    onPress={() => setCategoryId(cat.id)}
                    style={[
                      styles.categoryChip,
                      {
                        backgroundColor: active ? cat.color + "22" : colors.card,
                        borderColor: active ? cat.color : colors.border,
                      },
                    ]}
                  >
                    <Ionicons name={cat.icon as any} size={14} color={active ? cat.color : colors.mutedForeground} />
                    <Text style={[styles.categoryChipText, { color: active ? cat.color : colors.mutedForeground }]}>
                      {cat.name}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>

          {/* Name */}
          <View style={styles.fieldContainer}>
            <Text style={[styles.label, { color: colors.mutedForeground, textAlign: isRTL ? "right" : "left" }]}>
              {t.name.toUpperCase()}
            </Text>
            <TextInput
              style={[styles.input, { backgroundColor: colors.card, borderColor: colors.border, color: colors.foreground, textAlign: isRTL ? "right" : "left" }]}
              value={name}
              onChangeText={setName}
              placeholder={t.name}
              placeholderTextColor={colors.mutedForeground}
            />
          </View>

          {/* Price */}
          <View style={styles.fieldContainer}>
            <Text style={[styles.label, { color: colors.mutedForeground, textAlign: isRTL ? "right" : "left" }]}>
              {t.price.toUpperCase()}
            </Text>
            <TextInput
              style={[styles.input, { backgroundColor: colors.card, borderColor: colors.border, color: colors.foreground, textAlign: isRTL ? "right" : "left" }]}
              value={price}
              onChangeText={setPrice}
              placeholder="0.00"
              placeholderTextColor={colors.mutedForeground}
              keyboardType="numeric"
            />
          </View>

          {/* Description */}
          <View style={styles.fieldContainer}>
            <Text style={[styles.label, { color: colors.mutedForeground, textAlign: isRTL ? "right" : "left" }]}>
              {t.description.toUpperCase()}
            </Text>
            <TextInput
              style={[styles.input, styles.multilineInput, { backgroundColor: colors.card, borderColor: colors.border, color: colors.foreground, textAlign: isRTL ? "right" : "left" }]}
              value={description}
              onChangeText={setDescription}
              placeholder={t.description}
              placeholderTextColor={colors.mutedForeground}
              multiline
              numberOfLines={3}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  headerRow: {
    alignItems: "center",
    justifyContent: "space-between",
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 17,
    fontFamily: "Inter_700Bold",
  },
  saveBtn: {
    paddingHorizontal: 20,
    paddingVertical: 9,
    borderRadius: 20,
  },
  saveBtnText: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
  content: {
    padding: 16,
    gap: 18,
  },
  imagePicker: {
    width: 100,
    height: 100,
    borderRadius: 20,
    borderWidth: 1.5,
    alignSelf: "center",
    overflow: "hidden",
    marginBottom: 4,
  },
  previewImage: { width: 100, height: 100 },
  imagePlaceholder: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  cameraIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  imagePlaceholderText: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
  },
  fieldContainer: { gap: 8 },
  label: {
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.8,
  },
  categoryScroll: { marginHorizontal: -2 },
  categoryChips: {
    flexDirection: "row",
    gap: 8,
    paddingHorizontal: 2,
    paddingBottom: 4,
  },
  categoryChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  categoryChipText: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
  },
  input: {
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 13,
    fontSize: 15,
    fontFamily: "Inter_400Regular",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  multilineInput: {
    minHeight: 80,
    textAlignVertical: "top",
  },
});
