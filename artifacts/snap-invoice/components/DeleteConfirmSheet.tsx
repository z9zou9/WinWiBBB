
import React from "react";
import { Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Animated, { FadeIn, SlideInDown } from "react-native-reanimated";

import { useLanguage } from "@/context/LanguageContext";
import { useColors } from "@/hooks/useColors";

interface DeleteConfirmSheetProps {
  visible: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  message?: string;
}

export function DeleteConfirmSheet({ visible, onConfirm, onCancel, message }: DeleteConfirmSheetProps) {
  const colors = useColors();
  const { t } = useLanguage();

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <Animated.View entering={FadeIn.duration(200)} style={styles.overlay}>
        <Animated.View
          entering={SlideInDown.springify().damping(18)}
          style={[styles.sheet, { backgroundColor: colors.card, borderColor: colors.border }]}
        >
          {/* Icon */}
          <View style={[styles.iconWrap, { backgroundColor: colors.destructive + "15" }]}>
            <View style={[styles.iconInner, { backgroundColor: colors.destructive + "25" }]}>
              <Text style={styles.iconEmoji}>!</Text>
            </View>
          </View>

          <Text style={[styles.message, { color: colors.foreground }]}>
            {message || t.deleteConfirm}
          </Text>
          <Text style={[styles.sub, { color: colors.mutedForeground }]}>
            Cette action est irréversible.
          </Text>

          <View style={styles.buttons}>
            <TouchableOpacity
              style={[styles.cancelBtn, { backgroundColor: colors.muted, borderColor: colors.border }]}
              onPress={onCancel}
            >
              <Text style={[styles.cancelText, { color: colors.foreground }]}>{t.cancel}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.deleteBtn, { backgroundColor: colors.destructive }]}
              onPress={onConfirm}
              activeOpacity={0.85}
            >
              <Text style={styles.deleteText}>{t.delete}</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    alignItems: "center",
    justifyContent: "center",
    padding: 32,
  },
  sheet: {
    borderRadius: 24,
    padding: 28,
    borderWidth: 1,
    width: "100%",
    alignItems: "center",
    gap: 12,
  },
  iconWrap: {
    width: 70,
    height: 70,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  iconInner: {
    width: 50,
    height: 50,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  iconEmoji: {
    fontSize: 24,
    fontFamily: "Inter_700Bold",
    color: "#EF4444",
  },
  message: {
    fontSize: 17,
    fontFamily: "Inter_700Bold",
    textAlign: "center",
  },
  sub: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    textAlign: "center",
    marginBottom: 8,
  },
  buttons: {
    flexDirection: "row",
    gap: 12,
    width: "100%",
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: "center",
  },
  cancelText: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
  deleteBtn: {
    flex: 1,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
    shadowColor: "#EF4444",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  deleteText: {
    color: "#fff",
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
  },
});
