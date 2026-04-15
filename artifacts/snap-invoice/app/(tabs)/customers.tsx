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

import { CustomerCard } from "@/components/CustomerCard";
import { DeleteConfirmSheet } from "@/components/DeleteConfirmSheet";
import { FormModal } from "@/components/FormModal";
import { GlassButton } from "@/components/GlassButton";
import { Customer, useCustomers } from "@/context/CustomersContext";
import { useLanguage } from "@/context/LanguageContext";
import { useColors } from "@/hooks/useColors";

export default function CustomersScreen() {
  const colors = useColors();
  const { t, isRTL } = useLanguage();
  const { customers, addCustomer, updateCustomer, deleteCustomer } = useCustomers();
  const insets = useSafeAreaInsets();

  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [editTarget, setEditTarget] = useState<Customer | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);

  const topPad = Platform.OS === "web" ? Math.max(insets.top, 67) : insets.top;

  const filtered = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search) ||
      c.city.toLowerCase().includes(search.toLowerCase())
  );

  const fields = [
    { key: "name", label: t.name, placeholder: t.name },
    { key: "phone", label: t.phone, placeholder: t.phone, keyboardType: "phone-pad" as const },
    { key: "address", label: t.address, placeholder: t.address },
    { key: "city", label: t.city, placeholder: t.city },
  ];

  const handleSave = async (values: Record<string, string>) => {
    if (!values.name?.trim()) return;
    if (editTarget) {
      await updateCustomer(editTarget.id, {
        name: values.name,
        phone: values.phone || "",
        address: values.address || "",
        city: values.city || "",
      });
      setEditTarget(null);
    } else {
      await addCustomer({
        name: values.name,
        phone: values.phone || "",
        address: values.address || "",
        city: values.city || "",
      });
      setShowAdd(false);
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    await deleteCustomer(deleteTarget);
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
              {customers.length} {t.totalCustomers}
            </Text>
            <Text style={[styles.title, { color: colors.foreground }]}>{t.customers}</Text>
          </View>
          <GlassButton
            icon={<Ionicons name="add" size={20} color={colors.primary} />}
            onPress={() => setShowAdd(true)}
            accentColor={colors.primary}
            size="sm"
            style={{ width: 44, height: 44, alignItems: "center", justifyContent: "center" }}
          />
        </View>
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
              <Ionicons name="people-outline" size={32} color={colors.primary} />
            </View>
            <Text style={[styles.emptyTitle, { color: colors.foreground }]}>
              {customers.length === 0 ? t.noCustomers : "Aucun résultat"}
            </Text>
            {customers.length === 0 && (
              <TouchableOpacity
                style={[styles.emptyBtn, { backgroundColor: colors.primary }]}
                onPress={() => setShowAdd(true)}
              >
                <Text style={styles.emptyBtnText}>{t.addCustomer}</Text>
              </TouchableOpacity>
            )}
          </Animated.View>
        ) : (
          filtered.map((customer, i) => (
            <CustomerCard
              key={customer.id}
              customer={customer}
              index={i}
              onEdit={() => setEditTarget(customer)}
              onDelete={() => setDeleteTarget(customer.id)}
            />
          ))
        )}
      </ScrollView>

      <FormModal
        visible={showAdd || editTarget !== null}
        title={editTarget ? t.editCustomer : t.addCustomer}
        fields={fields}
        initialValues={
          editTarget
            ? { name: editTarget.name, phone: editTarget.phone, address: editTarget.address, city: editTarget.city }
            : {}
        }
        onSave={handleSave}
        onClose={() => { setShowAdd(false); setEditTarget(null); }}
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
    gap: 14,
  },
  headerRow: {
    alignItems: "center",
    justifyContent: "space-between",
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
  addBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#1B2CC1",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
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
