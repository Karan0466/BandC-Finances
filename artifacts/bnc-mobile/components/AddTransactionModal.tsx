import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useTransactions } from "@/context/TransactionContext";
import { useColors } from "@/hooks/useColors";

const INCOME_CATEGORIES = ["Painting", "Flooring", "Renovation", "Repair", "Other"];
const EXPENSE_CATEGORIES = ["Materials", "Tools", "Transport", "Labour", "Other"];

interface Props {
  visible: boolean;
  onClose: () => void;
}

export default function AddTransactionModal({ visible, onClose }: Props) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { addTransaction } = useTransactions();

  const [type, setType] = useState<"income" | "expense">("income");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Other");

  const categories = type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const handleSave = () => {
    const parsed = parseFloat(amount);
    if (!parsed || parsed <= 0 || !description.trim()) return;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    addTransaction({ type, amount: parsed, description: description.trim(), category });
    setAmount("");
    setDescription("");
    setCategory("Other");
    setType("income");
    onClose();
  };

  const handleTypeChange = (t: "income" | "expense") => {
    Haptics.selectionAsync();
    setType(t);
    setCategory("Other");
  };

  const styles = StyleSheet.create({
    overlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "flex-end" },
    sheet: {
      backgroundColor: colors.card,
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      paddingBottom: insets.bottom + 16,
    },
    handle: {
      width: 40,
      height: 4,
      backgroundColor: colors.border,
      borderRadius: 2,
      alignSelf: "center",
      marginTop: 12,
      marginBottom: 8,
    },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingHorizontal: 20,
      paddingVertical: 12,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    headerTitle: { fontSize: 18, fontWeight: "700" as const, color: colors.foreground },
    closeBtn: { padding: 4 },
    body: { padding: 20 },
    label: { fontSize: 13, fontWeight: "600" as const, color: colors.mutedForeground, marginBottom: 8, textTransform: "uppercase" as const, letterSpacing: 0.5 },
    toggle: { flexDirection: "row", backgroundColor: colors.muted, borderRadius: 10, padding: 4, marginBottom: 20 },
    toggleBtn: { flex: 1, paddingVertical: 10, alignItems: "center", borderRadius: 8 },
    toggleActive: { backgroundColor: colors.card, shadowColor: "#000", shadowOpacity: 0.08, shadowRadius: 4, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
    toggleText: { fontSize: 15, fontWeight: "600" as const },
    amountRow: { flexDirection: "row", alignItems: "center", backgroundColor: colors.muted, borderRadius: 12, paddingHorizontal: 16, marginBottom: 16 },
    currencyLabel: { fontSize: 22, fontWeight: "700" as const, color: colors.mutedForeground },
    amountInput: { flex: 1, fontSize: 28, fontWeight: "700" as const, color: colors.foreground, paddingVertical: 14, paddingLeft: 8 },
    input: {
      backgroundColor: colors.muted,
      borderRadius: 12,
      paddingHorizontal: 16,
      paddingVertical: 14,
      fontSize: 16,
      color: colors.foreground,
      marginBottom: 16,
    },
    catGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 24 },
    catChip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1.5, borderColor: colors.border, backgroundColor: colors.card },
    catChipActive: { borderColor: colors.primary, backgroundColor: colors.secondary },
    catText: { fontSize: 14, color: colors.mutedForeground, fontWeight: "500" as const },
    catTextActive: { color: colors.primary, fontWeight: "600" as const },
    saveBtn: {
      backgroundColor: colors.primary,
      borderRadius: 14,
      paddingVertical: 16,
      alignItems: "center",
    },
    saveBtnText: { color: "#fff", fontSize: 17, fontWeight: "700" as const },
  });

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.overlay} onPress={onClose}>
        <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"}>
          <Pressable>
            <View style={styles.sheet}>
              <View style={styles.handle} />
              <View style={styles.header}>
                <Text style={styles.headerTitle}>New Transaction</Text>
                <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
                  <Feather name="x" size={22} color={colors.mutedForeground} />
                </TouchableOpacity>
              </View>
              <ScrollView style={styles.body} keyboardShouldPersistTaps="handled">
                <View style={styles.toggle}>
                  <TouchableOpacity
                    style={[styles.toggleBtn, type === "income" && styles.toggleActive]}
                    onPress={() => handleTypeChange("income")}
                  >
                    <Text style={[styles.toggleText, { color: type === "income" ? "#22C55E" : colors.mutedForeground }]}>
                      Income
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.toggleBtn, type === "expense" && styles.toggleActive]}
                    onPress={() => handleTypeChange("expense")}
                  >
                    <Text style={[styles.toggleText, { color: type === "expense" ? "#EF4444" : colors.mutedForeground }]}>
                      Expense
                    </Text>
                  </TouchableOpacity>
                </View>

                <Text style={styles.label}>Amount (HK$)</Text>
                <View style={styles.amountRow}>
                  <Text style={styles.currencyLabel}>$</Text>
                  <TextInput
                    style={styles.amountInput}
                    placeholder="0"
                    placeholderTextColor={colors.mutedForeground}
                    keyboardType="decimal-pad"
                    value={amount}
                    onChangeText={setAmount}
                    testID="amount-input"
                  />
                </View>

                <Text style={styles.label}>Description</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g. Bedroom painting job"
                  placeholderTextColor={colors.mutedForeground}
                  value={description}
                  onChangeText={setDescription}
                  testID="description-input"
                />

                <Text style={styles.label}>Category</Text>
                <View style={styles.catGrid}>
                  {categories.map((cat) => (
                    <TouchableOpacity
                      key={cat}
                      style={[styles.catChip, category === cat && styles.catChipActive]}
                      onPress={() => setCategory(cat)}
                    >
                      <Text style={[styles.catText, category === cat && styles.catTextActive]}>{cat}</Text>
                    </TouchableOpacity>
                  ))}
                </View>

                <TouchableOpacity
                  style={[styles.saveBtn, { opacity: !amount || !description ? 0.5 : 1 }]}
                  onPress={handleSave}
                  disabled={!amount || !description}
                  testID="save-transaction-btn"
                >
                  <Text style={styles.saveBtnText}>Save Transaction</Text>
                </TouchableOpacity>
              </ScrollView>
            </View>
          </Pressable>
        </KeyboardAvoidingView>
      </Pressable>
    </Modal>
  );
}
