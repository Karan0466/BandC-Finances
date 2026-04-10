import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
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
    overlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.55)", justifyContent: "flex-end" },
    sheet: {
      backgroundColor: colors.background,
      borderTopLeftRadius: 28,
      borderTopRightRadius: 28,
      paddingBottom: insets.bottom + 20,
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
    gradientHeader: {
      paddingHorizontal: 20,
      paddingTop: 6,
      paddingBottom: 20,
    },
    headerRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 16,
    },
    headerTitle: { fontSize: 20, fontWeight: "800" as const, color: "#fff", letterSpacing: -0.3 },
    closeBtn: {
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: "rgba(255,255,255,0.15)",
      alignItems: "center",
      justifyContent: "center",
    },
    toggle: {
      flexDirection: "row",
      backgroundColor: "rgba(255,255,255,0.12)",
      borderRadius: 14,
      padding: 4,
    },
    toggleBtn: {
      flex: 1,
      paddingVertical: 10,
      alignItems: "center",
      borderRadius: 11,
      flexDirection: "row",
      justifyContent: "center",
      gap: 6,
    },
    toggleActive: {
      backgroundColor: "rgba(255,255,255,0.95)",
      shadowColor: "#000",
      shadowOpacity: 0.15,
      shadowRadius: 6,
      shadowOffset: { width: 0, height: 2 },
      elevation: 3,
    },
    toggleText: { fontSize: 14, fontWeight: "700" as const },
    body: { paddingHorizontal: 20, paddingTop: 20 },
    label: {
      fontSize: 11,
      fontWeight: "700" as const,
      color: colors.mutedForeground,
      marginBottom: 8,
      textTransform: "uppercase" as const,
      letterSpacing: 0.8,
    },
    amountRow: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.card,
      borderRadius: 14,
      paddingHorizontal: 16,
      marginBottom: 16,
      borderWidth: 1.5,
      borderColor: colors.border,
    },
    currencyLabel: { fontSize: 24, fontWeight: "700" as const, color: colors.mutedForeground },
    amountInput: {
      flex: 1,
      fontSize: 30,
      fontWeight: "800" as const,
      color: colors.foreground,
      paddingVertical: 14,
      paddingLeft: 8,
    },
    input: {
      backgroundColor: colors.card,
      borderRadius: 14,
      paddingHorizontal: 16,
      paddingVertical: 14,
      fontSize: 16,
      color: colors.foreground,
      marginBottom: 16,
      borderWidth: 1.5,
      borderColor: colors.border,
    },
    catGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 24 },
    catChip: {
      paddingHorizontal: 14,
      paddingVertical: 8,
      borderRadius: 20,
      borderWidth: 1.5,
      borderColor: colors.border,
      backgroundColor: colors.card,
    },
    catChipActive: { borderColor: colors.primary, backgroundColor: colors.secondary },
    catText: { fontSize: 14, color: colors.mutedForeground, fontWeight: "500" as const },
    catTextActive: { color: colors.primary, fontWeight: "700" as const },
    saveBtn: {
      borderRadius: 16,
      paddingVertical: 17,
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
              <LinearGradient
                colors={type === "income" ? ["#064E3B", "#065F46"] : ["#450A0A", "#7F1D1D"]}
                style={styles.gradientHeader}
              >
                <View style={styles.handle} />
                <View style={styles.headerRow}>
                  <View>
                    <Text style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", fontWeight: "500" as const, marginBottom: 2 }}>
                      New Entry
                    </Text>
                    <Text style={styles.headerTitle}>Add Transaction</Text>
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
                    <Feather
                      name="trending-up"
                      size={14}
                      color={type === "income" ? "#22C55E" : "rgba(255,255,255,0.6)"}
                    />
                    <Text
                      style={[
                        styles.toggleText,
                        { color: type === "income" ? "#22C55E" : "rgba(255,255,255,0.6)" },
                      ]}
                    >
                      Income
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.toggleBtn, type === "expense" && styles.toggleActive]}
                    onPress={() => handleTypeChange("expense")}
                  >
                    <Feather
                      name="trending-down"
                      size={14}
                      color={type === "expense" ? "#EF4444" : "rgba(255,255,255,0.6)"}
                    />
                    <Text
                      style={[
                        styles.toggleText,
                        { color: type === "expense" ? "#EF4444" : "rgba(255,255,255,0.6)" },
                      ]}
                    >
                      Expense
                    </Text>
                  </TouchableOpacity>
                </View>
              </LinearGradient>

              <ScrollView style={styles.body} keyboardShouldPersistTaps="handled">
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
                  <LinearGradient
                    colors={type === "income" ? ["#16A34A", "#22C55E"] : ["#DC2626", "#EF4444"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={[styles.saveBtn, { width: "100%" }]}
                  >
                    <Feather name="check" size={18} color="#fff" style={{ marginRight: 8 }} />
                    <Text style={styles.saveBtnText}>Save Transaction</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </ScrollView>
            </View>
          </Pressable>
        </KeyboardAvoidingView>
      </Pressable>
    </Modal>
  );
}
