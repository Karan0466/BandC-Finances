import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useState } from "react";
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

import { Transaction, useTransactions } from "@/context/TransactionContext";
import { useColors } from "@/hooks/useColors";

const INCOME_CATEGORIES = ["Painting", "Flooring", "Renovation", "Repair", "Other"];
const EXPENSE_CATEGORIES = ["Materials", "Tools", "Transport", "Labour", "Other"];

interface Props {
  visible: boolean;
  onClose: () => void;
  editingTransaction?: Transaction | null;
}

export default function AddTransactionModal({ visible, onClose, editingTransaction }: Props) {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { addTransaction, updateTransaction } = useTransactions();

  const isEditing = !!editingTransaction;

  const [type, setType] = useState<"income" | "expense">("income");
  const [amount, setAmount] = useState("");
  const [clientName, setClientName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Other");

  useEffect(() => {
    if (editingTransaction) {
      setType(editingTransaction.type);
      setAmount(editingTransaction.amount.toString());
      setClientName(editingTransaction.clientName ?? "");
      setDescription(editingTransaction.description);
      setCategory(editingTransaction.category);
    } else {
      setType("income");
      setAmount("");
      setClientName("");
      setDescription("");
      setCategory("Other");
    }
  }, [editingTransaction, visible]);

  const categories = type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
  const isValid = amount.trim().length > 0 && parseFloat(amount) > 0 && description.trim().length > 0;

  const handleSave = () => {
    if (!isValid) return;
    const parsed = parseFloat(amount);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    if (isEditing && editingTransaction) {
      updateTransaction(editingTransaction.id, {
        type,
        amount: parsed,
        clientName: clientName.trim() || undefined,
        description: description.trim(),
        category,
      });
    } else {
      addTransaction({ type, amount: parsed, clientName: clientName.trim() || undefined, description: description.trim(), category });
    }
    onClose();
  };

  const handleTypeChange = (t: "income" | "expense") => {
    Haptics.selectionAsync();
    setType(t);
    if (!editingTransaction) setCategory("Other");
  };

  const headerColors: [string, string] =
    type === "income" ? ["#064E3B", "#065F46"] : ["#450A0A", "#7F1D1D"];
  const saveColors: [string, string] =
    type === "income" ? ["#16A34A", "#22C55E"] : ["#DC2626", "#EF4444"];

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.overlay} onPress={onClose}>
        <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"}>
          <Pressable>
            <View style={[styles.sheet, { paddingBottom: insets.bottom + 20 }]}>
              <LinearGradient colors={headerColors} style={styles.gradientHeader}>
                <View style={styles.handle} />
                <View style={styles.headerRow}>
                  <View>
                    <Text style={styles.headerSubtitle}>{isEditing ? "Editing Entry" : "New Entry"}</Text>
                    <Text style={styles.headerTitle}>{isEditing ? "Edit Transaction" : "Add Transaction"}</Text>
                  </View>
                  <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
                    <Feather name="x" size={16} color="rgba(255,255,255,0.8)" />
                  </TouchableOpacity>
                </View>

                <View style={styles.toggle}>
                  <TouchableOpacity
                    style={[styles.toggleBtn, type === "income" && styles.toggleActive]}
                    onPress={() => handleTypeChange("income")}
                  >
                    <Feather name="trending-up" size={14} color={type === "income" ? "#22C55E" : "rgba(255,255,255,0.6)"} />
                    <Text style={[styles.toggleText, { color: type === "income" ? "#22C55E" : "rgba(255,255,255,0.6)" }]}>
                      Income
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.toggleBtn, type === "expense" && styles.toggleActive]}
                    onPress={() => handleTypeChange("expense")}
                  >
                    <Feather name="trending-down" size={14} color={type === "expense" ? "#EF4444" : "rgba(255,255,255,0.6)"} />
                    <Text style={[styles.toggleText, { color: type === "expense" ? "#EF4444" : "rgba(255,255,255,0.6)" }]}>
                      Expense
                    </Text>
                  </TouchableOpacity>
                </View>
              </LinearGradient>

              <ScrollView style={styles.body} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
                <Text style={[styles.label, { color: colors.mutedForeground }]}>Amount (HK$)</Text>
                <View style={[styles.amountRow, { backgroundColor: colors.card, borderColor: colors.border }]}>
                  <Text style={[styles.currencyLabel, { color: colors.mutedForeground }]}>$</Text>
                  <TextInput
                    style={[styles.amountInput, { color: colors.foreground }]}
                    placeholder="0"
                    placeholderTextColor={colors.mutedForeground}
                    keyboardType="decimal-pad"
                    value={amount}
                    onChangeText={setAmount}
                    testID="amount-input"
                  />
                </View>

                <Text style={[styles.label, { color: colors.mutedForeground }]}>Client Name</Text>
                <TextInput
                  style={[styles.input, { backgroundColor: colors.card, borderColor: colors.border, color: colors.foreground }]}
                  placeholder="e.g. Mr. Chan / ABC Co."
                  placeholderTextColor={colors.mutedForeground}
                  value={clientName}
                  onChangeText={setClientName}
                  testID="client-name-input"
                />

                <Text style={[styles.label, { color: colors.mutedForeground }]}>Description</Text>
                <TextInput
                  style={[styles.input, { backgroundColor: colors.card, borderColor: colors.border, color: colors.foreground }]}
                  placeholder="e.g. Bedroom painting job"
                  placeholderTextColor={colors.mutedForeground}
                  value={description}
                  onChangeText={setDescription}
                  testID="description-input"
                />

                <Text style={[styles.label, { color: colors.mutedForeground }]}>Category</Text>
                <View style={styles.catGrid}>
                  {categories.map((cat) => (
                    <TouchableOpacity
                      key={cat}
                      style={[
                        styles.catChip,
                        { borderColor: colors.border, backgroundColor: colors.card },
                        category === cat && { borderColor: colors.primary, backgroundColor: colors.secondary },
                      ]}
                      onPress={() => {
                        Haptics.selectionAsync();
                        setCategory(cat);
                      }}
                    >
                      <Text
                        style={[
                          styles.catText,
                          { color: colors.mutedForeground },
                          category === cat && { color: colors.primary, fontWeight: "700" as const },
                        ]}
                      >
                        {cat}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>

                <TouchableOpacity
                  onPress={handleSave}
                  disabled={!isValid}
                  activeOpacity={0.85}
                  testID="save-transaction-btn"
                  style={{ opacity: isValid ? 1 : 0.45, borderRadius: 16, overflow: "hidden" }}
                >
                  <LinearGradient
                    colors={saveColors}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.saveBtn}
                  >
                    <Feather name={isEditing ? "save" : "check"} size={18} color="#fff" />
                    <Text style={styles.saveBtnText}>{isEditing ? "Save Changes" : "Save Transaction"}</Text>
                  </LinearGradient>
                </TouchableOpacity>

                <View style={{ height: 20 }} />
              </ScrollView>
            </View>
          </Pressable>
        </KeyboardAvoidingView>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.55)", justifyContent: "flex-end" },
  sheet: {
    backgroundColor: "#F5F5F5",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    overflow: "hidden",
  },
  handle: {
    width: 36,
    height: 4,
    backgroundColor: "rgba(255,255,255,0.35)",
    borderRadius: 2,
    alignSelf: "center",
    marginTop: 10,
    marginBottom: 0,
  },
  gradientHeader: { paddingHorizontal: 20, paddingTop: 6, paddingBottom: 20 },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 },
  headerSubtitle: { fontSize: 12, color: "rgba(255,255,255,0.5)", fontWeight: "500" as const, marginBottom: 2 },
  headerTitle: { fontSize: 20, fontWeight: "800" as const, color: "#fff", letterSpacing: -0.3 },
  closeBtn: {
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.15)",
    alignItems: "center", justifyContent: "center",
  },
  toggle: { flexDirection: "row", backgroundColor: "rgba(255,255,255,0.12)", borderRadius: 14, padding: 4 },
  toggleBtn: {
    flex: 1, paddingVertical: 10, alignItems: "center", borderRadius: 11,
    flexDirection: "row", justifyContent: "center", gap: 6,
  },
  toggleActive: {
    backgroundColor: "rgba(255,255,255,0.95)",
    shadowColor: "#000", shadowOpacity: 0.15, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 3,
  },
  toggleText: { fontSize: 14, fontWeight: "700" as const },
  body: { paddingHorizontal: 20, paddingTop: 20 },
  label: { fontSize: 11, fontWeight: "700" as const, marginBottom: 8, textTransform: "uppercase" as const, letterSpacing: 0.8 },
  amountRow: { flexDirection: "row", alignItems: "center", borderRadius: 14, paddingHorizontal: 16, marginBottom: 16, borderWidth: 1.5 },
  currencyLabel: { fontSize: 24, fontWeight: "700" as const },
  amountInput: { flex: 1, fontSize: 30, fontWeight: "800" as const, paddingVertical: 14, paddingLeft: 8 },
  input: { borderRadius: 14, paddingHorizontal: 16, paddingVertical: 14, fontSize: 16, marginBottom: 16, borderWidth: 1.5 },
  catGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 24 },
  catChip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, borderWidth: 1.5 },
  catText: { fontSize: 14, fontWeight: "500" as const },
  saveBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, paddingVertical: 17, borderRadius: 16 },
  saveBtnText: { color: "#fff", fontSize: 17, fontWeight: "700" as const },
});
