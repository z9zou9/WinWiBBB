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
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CustomerCard } from "@/components/CustomerCard";
import { DeleteConfirmSheet } from "@/components/DeleteConfirmSheet";
import { FormModal } from "@/components/FormModal";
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
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.card, borderBottomColor: colors.border, paddingTop: topPad + 8 }]}>
        <View style={[styles.headerRow, { flexDirection: isRTL ? "row-reverse" : "row" }]}>
          <Text style={[styles.title, { color: colors.foreground }]}>{t.customers}</Text>
          <TouchableOpacity
            style={[styles.addBtn, { backgroundColor: colors.primary }]}
            onPress={() => setShowAdd(true)}
          >
            <Ionicons name="add" size={20} color="#fff" />
            <Text style={styles.addBtnText}>{t.addCustomer}</Text>
          </TouchableOpacity>
        </View>
        <TextInput
          style={[
            styles.searchInput,
            {
              backgroundColor: colors.muted,
              color: colors.foreground,
              borderColor: colors.border,
              textAlign: isRTL ? "right" : "left",
            },
          ]}
          placeholder={t.search}
          placeholderTextColor={colors.mutedForeground}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <ScrollView
        contentContainerStyle={[styles.list, { paddingBottom: Platform.OS === "web" ? 100 : 100 }]}
        showsVerticalScrollIndicator={false}
      >
        {filtered.length === 0 ? (
          <View style={[styles.emptyState]}>
            <Ionicons name="people-outline" size={48} color={colors.mutedForeground} />
            <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
              {customers.length === 0 ? t.noCustomers : t.search}
            </Text>
          </View>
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
        initialValues={editTarget ? { name: editTarget.name, phone: editTarget.phone, address: editTarget.address, city: editTarget.city } : {}}
        onSave={handleSave}
        onClose={() => { setShowAdd(false); setEditTarget(null); }}
      />

      <DeleteConfirmSheet
        visible={deleteTarget !== null}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingHorizontal: 16,
    paddingBottom: 14,
    borderBottomWidth: 1,
    gap: 12,
  },
  headerRow: {
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    fontSize: 24,
    fontFamily: "Inter_700Bold",
  },
  addBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 24,
  },
  addBtnText: {
    color: "#fff",
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
  },
  searchInput: {
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    fontFamily: "Inter_400Regular",
  },
  list: {
    paddingTop: 16,
    gap: 0,
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 80,
    gap: 12,
  },
  emptyText: {
    fontSize: 16,
    fontFamily: "Inter_400Regular",
  },
});
