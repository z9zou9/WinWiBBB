import { Feather } from "@expo/vector-icons";
import React, { useEffect, useRef, useState } from "react";
import {
  Alert,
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
        <View style={[styles.header, { borderBottomColor: colors.border, flexDirection: isRTL ? "row-reverse" : "row" }]}>
          <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
            <Feather name="x" size={22} color={colors.foreground} />
          </TouchableOpacity>
          <Text style={[styles.title, { color: colors.foreground }]}>{title}</Text>
          <TouchableOpacity onPress={handleSave} style={[styles.saveBtn, { backgroundColor: colors.primary }]}>
            <Text style={styles.saveBtnText}>{t.save}</Text>
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          {onPickImage !== undefined && (
            <TouchableOpacity onPress={onPickImage} style={[styles.imagePicker, { borderColor: colors.border, backgroundColor: colors.muted }]}>
              {imageUri ? (
                <Image source={{ uri: imageUri }} style={styles.previewImage} resizeMode="cover" />
              ) : (
                <View style={styles.imagePlaceholder}>
                  <Feather name="camera" size={28} color={colors.mutedForeground} />
                  <Text style={[styles.imagePlaceholderText, { color: colors.mutedForeground }]}>Photo</Text>
                </View>
              )}
            </TouchableOpacity>
          )}

          {fields.map((field) => (
            <View key={field.key} style={styles.fieldContainer}>
              <Text style={[styles.label, { color: colors.foreground, textAlign: isRTL ? "right" : "left" }]}>
                {field.label}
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
    alignItems: "center",
    justifyContent: "space-between",
  },
  closeBtn: {
    padding: 4,
  },
  title: {
    fontSize: 17,
    fontFamily: "Inter_600SemiBold",
  },
  saveBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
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
    fontSize: 13,
    fontFamily: "Inter_500Medium",
  },
  input: {
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    fontFamily: "Inter_400Regular",
  },
  multilineInput: {
    minHeight: 80,
    textAlignVertical: "top",
  },
  imagePicker: {
    width: 100,
    height: 100,
    borderRadius: 16,
    borderWidth: 1.5,
    alignSelf: "center",
    overflow: "hidden",
    marginBottom: 8,
  },
  imagePlaceholder: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  imagePlaceholderText: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
  },
  previewImage: {
    width: 100,
    height: 100,
  },
});
