import { Feather } from "@expo/vector-icons";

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

import { useLanguage } from "@/context/LanguageContext";
import { useColors } from "@/hooks/useColors";

export interface FormField {
  key: string;
  label: string;
  placeholder?: string;
  keyboardType?: "default" | "numeric" | "phone-pad" | "email-address";
  multiline?: boolean;
}

interface FormModalProps {
  visible: boolean;
  title: string;
  fields: FormField[];
  initialValues?: Record<string, string>;
  onSave: (values: Record<string, string>) => void;
  onClose: () => void;
  imageUri?: string;
  onPickImage?: () => void;
}

export function FormModal({
  visible,
  title,
  fields,
  initialValues = {},
  onSave,
  onClose,
  imageUri,
  onPickImage,
}: FormModalProps) {
  const colors = useColors();
  const { t, isRTL } = useLanguage();
  const [values, setValues] = useState<Record<string, string>>(initialValues);

  useEffect(() => {
    setValues(initialValues);
  }, [visible]);

  const handleSave = () => {
    onSave(values);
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
              activeOpacity={0.85}
              style={[styles.saveBtn, { backgroundColor: colors.primary }]}
            >
              <Text style={styles.saveBtnText}>{t.save}</Text>
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          {/* Image picker */}
          {onPickImage !== undefined && (
            <TouchableOpacity
              onPress={onPickImage}
              style={[styles.imagePicker, { borderColor: colors.border, backgroundColor: colors.muted }]}
            >
              {imageUri ? (
                <Image source={{ uri: imageUri }} style={styles.previewImage} resizeMode="cover" />
              ) : (
                <View style={styles.imagePlaceholder}>
                  <View style={[styles.cameraIcon, { backgroundColor: colors.secondary }]}>
                    <Feather name="camera" size={20} color={colors.primary} />
                  </View>
                  <Text style={[styles.imagePlaceholderText, { color: colors.mutedForeground }]}>Ajouter photo</Text>
                </View>
              )}
            </TouchableOpacity>
          )}

          {fields.map((field) => (
            <View key={field.key} style={styles.fieldContainer}>
              <Text style={[styles.label, { color: colors.mutedForeground, textAlign: isRTL ? "right" : "left" }]}>
                {field.label.toUpperCase()}
              </Text>
              <TextInput
                style={[
                  styles.input,
                  field.multiline && styles.multilineInput,
                  {
                    backgroundColor: colors.card,
                    borderColor: colors.border,
                    color: colors.foreground,
                    textAlign: isRTL ? "right" : "left",
                  },
                ]}
                value={values[field.key] || ""}
                onChangeText={(text) => setValues((prev) => ({ ...prev, [field.key]: text }))}
                placeholder={field.placeholder || field.label}
                placeholderTextColor={colors.mutedForeground}
                keyboardType={field.keyboardType || "default"}
                multiline={field.multiline}
                numberOfLines={field.multiline ? 3 : 1}
              />
            </View>
          ))}
        </ScrollView>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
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
    color: "#fff",
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
  },
  content: {
    padding: 16,
    gap: 16,
  },
  fieldContainer: {
    gap: 6,
  },
  label: {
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
  imagePicker: {
    width: 100,
    height: 100,
    borderRadius: 20,
    borderWidth: 1.5,
    alignSelf: "center",
    overflow: "hidden",
    marginBottom: 8,
  },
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
  previewImage: {
    width: 100,
    height: 100,
  },
});
