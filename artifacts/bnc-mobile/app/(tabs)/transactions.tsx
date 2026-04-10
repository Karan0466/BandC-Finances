import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import {
  Alert,
  FlatList,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import AddTransactionModal from "@/components/AddTransactionModal";
import { Transaction, useTransactions } from "@/context/TransactionContext";
import { useColors } from "@/hooks/useColors";

function formatHKD(amount: number) {
  return "HK$" + amount.toLocaleString("en-HK", { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-HK", { day: "numeric", month: "short", year: "numeric" });
}

type FilterType = "all" | "income" | "expense";

export default function TransactionsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { transactions, deleteTransaction } = useTransactions();
  const [filter, setFilter] = useState<FilterType>("all");
  const [showModal, setShowModal] = useState(false);

  const webTopPad = Platform.OS === "web" ? 67 : 0;
  const webBottomPad = Platform.OS === "web" ? 34 : 0;

  const filtered = filter === "all" ? transactions : transactions.filter((t) => t.type === filter);

  const handleDelete = (tx: Transaction) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    Alert.alert("Delete Transaction", `Remove "${tx.description}"?`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
          deleteTransaction(tx.id);
        },
      },
    ]);
  };

  const FILTER_OPTIONS: { label: string; value: FilterType }[] = [
    { label: "All", value: "all" },
    { label: "Income", value: "income" },
    { label: "Expense", value: "expense" },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View
        style={{
          paddingTop: insets.top + 16 + webTopPad,
          paddingHorizontal: 16,
          paddingBottom: 12,
          backgroundColor: colors.background,
        }}
      >
        <Text style={{ fontSize: 22, fontWeight: "800" as const, color: colors.foreground, marginBottom: 14 }}>
          Transactions
        </Text>
        <View style={{ flexDirection: "row", gap: 8 }}>
          {FILTER_OPTIONS.map((opt) => (
            <TouchableOpacity
              key={opt.value}
              style={[
                styles.filterChip,
                {
                  backgroundColor: filter === opt.value ? colors.primary : colors.card,
                  borderColor: filter === opt.value ? colors.primary : colors.border,
                },
              ]}
              onPress={() => {
                Haptics.selectionAsync();
                setFilter(opt.value);
              }}
            >
              <Text
                style={{
                  fontSize: 13,
                  fontWeight: "600" as const,
                  color: filter === opt.value ? "#fff" : colors.mutedForeground,
                }}
              >
                {opt.label}
              </Text>
            </TouchableOpacity>
          ))}
          <View style={{ flex: 1 }} />
          <Text style={{ fontSize: 13, color: colors.mutedForeground, alignSelf: "center" }}>
            {filtered.length} records
          </Text>
        </View>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        scrollEnabled={filtered.length > 0}
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingBottom: insets.bottom + 100 + webBottomPad,
          paddingTop: 8,
        }}
        renderItem={({ item: tx }) => (
          <TouchableOpacity
            activeOpacity={0.8}
            onLongPress={() => handleDelete(tx)}
            style={[
              styles.txCard,
              {
                backgroundColor: colors.card,
                borderRadius: 14,
                marginBottom: 10,
              },
            ]}
          >
            <View
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                backgroundColor: tx.type === "income" ? "#22C55E18" : "#EF444418",
                alignItems: "center",
                justifyContent: "center",
                marginRight: 12,
              }}
            >
              <Feather
                name={tx.type === "income" ? "arrow-down-left" : "arrow-up-right"}
                size={20}
                color={tx.type === "income" ? "#22C55E" : "#EF4444"}
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 15, fontWeight: "600" as const, color: colors.foreground }} numberOfLines={1}>
                {tx.description}
              </Text>
              <Text style={{ fontSize: 12, color: colors.mutedForeground, marginTop: 2 }}>
                {tx.category} · {formatDate(tx.date)}
              </Text>
            </View>
            <Text
              style={{
                fontSize: 16,
                fontWeight: "700" as const,
                color: tx.type === "income" ? "#22C55E" : "#EF4444",
              }}
            >
              {tx.type === "income" ? "+" : "-"}{formatHKD(tx.amount)}
            </Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <View style={{ alignItems: "center", paddingVertical: 64 }}>
            <Feather name="file-text" size={40} color={colors.mutedForeground} />
            <Text style={{ fontSize: 16, color: colors.mutedForeground, marginTop: 12, textAlign: "center" }}>
              No transactions here.{"\n"}Tap + to add one.
            </Text>
          </View>
        }
      />

      <TouchableOpacity
        style={{
          position: "absolute",
          bottom: insets.bottom + 90 + webBottomPad,
          right: 20,
          width: 58,
          height: 58,
          borderRadius: 29,
          backgroundColor: colors.primary,
          alignItems: "center",
          justifyContent: "center",
          shadowColor: colors.primary,
          shadowOpacity: 0.4,
          shadowRadius: 12,
          shadowOffset: { width: 0, height: 4 },
          elevation: 8,
        }}
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          setShowModal(true);
        }}
        testID="fab-add-tx"
      >
        <Feather name="plus" size={28} color="#fff" />
      </TouchableOpacity>

      <AddTransactionModal visible={showModal} onClose={() => setShowModal(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1.5,
  },
  txCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
});
