import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import {
  CATEGORY_COLORS,
  CATEGORY_ICONS,
  Category,
  useCategories,
} from "@/context/CategoriesContext";
import { useLanguage } from "@/context/LanguageContext";
import { useColors } from "@/hooks/useColors";

interface ManageCategoriesModalProps {
  visible: boolean;
  onClose: () => void;
}

type Mode = "list" | "add" | "edit";

const ICON_SIZE = 44;

export function ManageCategoriesModal({ visible, onClose }: ManageCategoriesModalProps) {
  const colors = useColors();
  const { t, isRTL } = useLanguage();
  const { categories, addCategory, updateCategory, deleteCategory } = useCategories();
  const insets = useSafeAreaInsets();

  const [mode, setMode] = useState<Mode>("list");
  const [editTarget, setEditTarget] = useState<Category | null>(null);
  const [name, setName] = useState("");
  const [icon, setIcon] = useState(CATEGORY_ICONS[0]);
  const [color, setColor] = useState(CATEGORY_COLORS[0]);

  const openAdd = () => {
    setName("");
    setIcon(CATEGORY_ICONS[0]);
    setColor(CATEGORY_COLORS[0]);
    setEditTarget(null);
    setMode("add");
  };

  const openEdit = (cat: Category) => {
    setName(cat.name);
    setIcon(cat.icon);
    setColor(cat.color);
    setEditTarget(cat);
    setMode("edit");
  };

  const handleSave = async () => {
    if (!name.trim()) return;
    if (mode === "edit" && editTarget) {
      await updateCategory(editTarget.id, { name: name.trim(), icon, color });
    } else {
      await addCategory({ name: name.trim(), icon, color });
    }
    setMode("list");
  };

  const handleDelete = async (id: string) => {
    await deleteCategory(id);
  };

  const handleClose = () => {
    setMode("list");
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={handleClose}>
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        {/* Header */}
        <View style={[
          styles.header,
          { backgroundColor: colors.card, borderBottomColor: colors.border, paddingTop: insets.top + 8 }
        ]}>
          <View style={[styles.headerRow, { flexDirection: isRTL ? "row-reverse" : "row" }]}>
            <TouchableOpacity
              onPress={mode === "list" ? handleClose : () => setMode("list")}
              style={[styles.iconBtn, { backgroundColor: colors.muted }]}
            >
              <Ionicons name={mode === "list" ? "close" : "arrow-back"} size={18} color={colors.foreground} />
            </TouchableOpacity>
            <Text style={[styles.title, { color: colors.foreground }]}>
              {mode === "list" ? t.manageCategories : mode === "add" ? t.addCategory : t.editCategory}
            </Text>
            {mode === "list" ? (
              <TouchableOpacity
                onPress={openAdd}
                style={[styles.addHeaderBtn, { backgroundColor: colors.primary }]}
              >
                <Ionicons name="add" size={18} color={colors.background} />
                <Text style={[styles.addHeaderBtnText, { color: colors.background }]}>{t.addCategory}</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                onPress={handleSave}
                style={[styles.addHeaderBtn, { backgroundColor: colors.primary }]}
              >
                <Text style={[styles.addHeaderBtnText, { color: colors.background }]}>{t.save}</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {mode === "list" ? (
          <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
            {categories.length === 0 ? (
              <View style={styles.empty}>
                <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>{t.categories}</Text>
              </View>
            ) : (
              categories.map((cat) => (
                <View
                  key={cat.id}
                  style={[styles.categoryRow, { backgroundColor: colors.card, borderColor: colors.border, flexDirection: isRTL ? "row-reverse" : "row" }]}
                >
                  <View style={[styles.catIconBox, { backgroundColor: cat.color + "22" }]}>
                    <Ionicons name={cat.icon as any} size={22} color={cat.color} />
                  </View>
                  <Text style={[styles.catName, { color: colors.foreground, flex: 1, textAlign: isRTL ? "right" : "left" }]}>
                    {cat.name}
                  </Text>
                  <TouchableOpacity
                    onPress={() => openEdit(cat)}
                    style={[styles.actionBtn, { backgroundColor: colors.primary + "18", borderColor: colors.primary + "40" }]}
                  >
                    <Ionicons name="pencil-outline" size={15} color={colors.primary} />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => handleDelete(cat.id)}
                    style={[styles.actionBtn, { backgroundColor: colors.destructive + "18", borderColor: colors.destructive + "40" }]}
                  >
                    <Ionicons name="trash-outline" size={15} color={colors.destructive} />
                  </TouchableOpacity>
                </View>
              ))
            )}
          </ScrollView>
        ) : (
          <ScrollView contentContainerStyle={styles.form} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
            {/* Name */}
            <View style={styles.fieldGroup}>
              <Text style={[styles.fieldLabel, { color: colors.mutedForeground }]}>{t.name.toUpperCase()}</Text>
              <TextInput
                style={[styles.input, { backgroundColor: colors.card, borderColor: colors.border, color: colors.foreground, textAlign: isRTL ? "right" : "left" }]}
                value={name}
                onChangeText={setName}
                placeholder={t.name}
                placeholderTextColor={colors.mutedForeground}
                autoFocus
              />
            </View>

            {/* Color picker */}
            <View style={styles.fieldGroup}>
              <Text style={[styles.fieldLabel, { color: colors.mutedForeground }]}>COULEUR</Text>
              <View style={styles.colorGrid}>
                {CATEGORY_COLORS.map((c) => (
                  <TouchableOpacity
                    key={c}
                    onPress={() => setColor(c)}
                    style={[
                      styles.colorSwatch,
                      { backgroundColor: c },
                      color === c && styles.colorSwatchSelected,
                    ]}
                  >
                    {color === c && <Ionicons name="checkmark" size={14} color="#fff" />}
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Preview */}
            <View style={styles.fieldGroup}>
              <Text style={[styles.fieldLabel, { color: colors.mutedForeground }]}>APERÇU</Text>
              <View style={[styles.previewChip, { backgroundColor: color + "22", borderColor: color + "55" }]}>
                <Ionicons name={icon as any} size={16} color={color} />
                <Text style={[styles.previewChipText, { color }]}>{name || "..."}</Text>
              </View>
            </View>

            {/* Icon picker */}
            <View style={styles.fieldGroup}>
              <Text style={[styles.fieldLabel, { color: colors.mutedForeground }]}>ICÔNE</Text>
              <View style={styles.iconGrid}>
                {CATEGORY_ICONS.map((ic) => (
                  <TouchableOpacity
                    key={ic}
                    onPress={() => setIcon(ic)}
                    style={[
                      styles.iconCell,
                      {
                        backgroundColor: icon === ic ? color + "22" : colors.card,
                        borderColor: icon === ic ? color : colors.border,
                      },
                    ]}
                  >
                    <Ionicons name={ic as any} size={22} color={icon === ic ? color : colors.mutedForeground} />
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </ScrollView>
        )}
      </View>
    </Modal>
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
    gap: 12,
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 17,
    fontFamily: "Inter_700Bold",
    flex: 1,
    textAlign: "center",
  },
  addHeaderBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  addHeaderBtnText: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
  },
  list: {
    padding: 16,
    gap: 10,
  },
  empty: {
    alignItems: "center",
    paddingTop: 60,
  },
  emptyText: {
    fontSize: 15,
    fontFamily: "Inter_400Regular",
  },
  categoryRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderRadius: 14,
    borderWidth: 1,
    padding: 12,
  },
  catIconBox: {
    width: ICON_SIZE,
    height: ICON_SIZE,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  catName: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
  actionBtn: {
    width: 34,
    height: 34,
    borderRadius: 9,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  form: {
    padding: 16,
    gap: 20,
  },
  fieldGroup: {
    gap: 8,
  },
  fieldLabel: {
    fontSize: 10,
    fontFamily: "Inter_600SemiBold",
    letterSpacing: 0.8,
  },
  input: {
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 13,
    fontSize: 15,
    fontFamily: "Inter_400Regular",
  },
  colorGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  colorSwatch: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  colorSwatchSelected: {
    borderWidth: 2,
    borderColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  previewChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    alignSelf: "flex-start",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  previewChipText: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
  iconGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  iconCell: {
    width: 52,
    height: 52,
    borderRadius: 13,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
