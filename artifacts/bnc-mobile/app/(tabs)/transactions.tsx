import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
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
import MoreMenu, { MenuItem } from "@/components/MoreMenu";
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
type SortType = "date" | "amount";

export default function TransactionsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { transactions, deleteTransaction, clearAll } = useTransactions();
  const [filter, setFilter] = useState<FilterType>("all");
  const [sort, setSort] = useState<SortType>("date");
  const [showModal, setShowModal] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const webTopPad = Platform.OS === "web" ? 67 : 0;
  const webBottomPad = Platform.OS === "web" ? 34 : 0;

  const filtered = (filter === "all" ? transactions : transactions.filter((t) => t.type === filter))
    .slice()
    .sort((a, b) => {
      if (sort === "amount") return b.amount - a.amount;
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });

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

  const menuAnchorTop = insets.top + 70 + webTopPad;

  const menuItems: MenuItem[] = [
    {
      label: "Add Transaction",
      icon: "plus-circle",
      onPress: () => setShowModal(true),
    },
    {
      label: sort === "date" ? "Sort by Amount" : "Sort by Date",
      icon: "sliders",
      onPress: () => setSort((s) => (s === "date" ? "amount" : "date")),
    },
    {
      label: "Clear All Transactions",
      icon: "trash-2",
      destructive: true,
      onPress: () => {
        Alert.alert(
          "Clear All Transactions",
          "This will permanently delete all transactions. Are you sure?",
          [
            { text: "Cancel", style: "cancel" },
            {
              text: "Clear All",
              style: "destructive",
              onPress: () => {
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
                clearAll();
              },
            },
          ]
        );
      },
    },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <LinearGradient
        colors={["#0F172A", "#1E293B"]}
        style={{
          paddingTop: insets.top + 20 + webTopPad,
          paddingHorizontal: 20,
          paddingBottom: 18,
        }}
      >
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <View>
            <Text style={{ fontSize: 24, fontWeight: "800" as const, color: "#fff", letterSpacing: -0.5 }}>
              Transactions
            </Text>
            <Text style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", marginTop: 2 }}>
              {filtered.length} record{filtered.length !== 1 ? "s" : ""} · sorted by {sort}
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => {
              Haptics.selectionAsync();
              setShowMenu(true);
            }}
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: "rgba(255,255,255,0.12)",
              alignItems: "center",
              justifyContent: "center",
            }}
            testID="more-menu-btn-tx"
          >
            <Feather name="more-vertical" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
        <View style={{ flexDirection: "row", gap: 8 }}>
          {FILTER_OPTIONS.map((opt) => {
            const isActive = filter === opt.value;
            const chipColor = opt.value === "income" ? "#22C55E" : opt.value === "expense" ? "#EF4444" : colors.primary;
            return (
              <TouchableOpacity
                key={opt.value}
                style={[
                  styles.filterChip,
                  {
                    backgroundColor: isActive ? chipColor : "rgba(255,255,255,0.1)",
                    borderColor: isActive ? chipColor : "rgba(255,255,255,0.2)",
                  },
                ]}
                onPress={() => {
                  Haptics.selectionAsync();
                  setFilter(opt.value);
                }}
              >
                <Text style={{ fontSize: 13, fontWeight: "600" as const, color: isActive ? "#fff" : "rgba(255,255,255,0.65)" }}>
                  {opt.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </LinearGradient>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        scrollEnabled={filtered.length > 0}
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingBottom: insets.bottom + 100 + webBottomPad,
          paddingTop: 12,
        }}
        renderItem={({ item: tx }) => {
          const isIncome = tx.type === "income";
          const accentColor = isIncome ? "#22C55E" : "#EF4444";
          return (
            <View
              style={[
                styles.txCard,
                {
                  backgroundColor: colors.card,
                  borderRadius: 16,
                  marginBottom: 10,
                },
              ]}
            >
              <View
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: 14,
                  backgroundColor: accentColor + "15",
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: 12,
                  borderWidth: 1,
                  borderColor: accentColor + "25",
                }}
              >
                <Feather name={isIncome ? "arrow-down-left" : "arrow-up-right"} size={20} color={accentColor} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 15, fontWeight: "600" as const, color: colors.foreground }} numberOfLines={1}>
                  {tx.description}
                </Text>
                <Text style={{ fontSize: 12, color: colors.mutedForeground, marginTop: 3 }}>
                  {tx.category} · {formatDate(tx.date)}
                </Text>
              </View>
              <View style={{ alignItems: "flex-end", gap: 6 }}>
                <Text style={{ fontSize: 15, fontWeight: "700" as const, color: accentColor }}>
                  {isIncome ? "+" : "-"}{formatHKD(tx.amount)}
                </Text>
                <TouchableOpacity
                  onPress={() => handleDelete(tx)}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 8,
                    backgroundColor: "#EF444415",
                    alignItems: "center",
                    justifyContent: "center",
                    borderWidth: 1,
                    borderColor: "#EF444425",
                  }}
                  testID={`delete-btn-${tx.id}`}
                >
                  <Feather name="trash-2" size={14} color="#EF4444" />
                </TouchableOpacity>
              </View>
            </View>
          );
        }}
        ListEmptyComponent={
          <View style={{ alignItems: "center", paddingVertical: 64 }}>
            <View
              style={{
                width: 72,
                height: 72,
                borderRadius: 24,
                backgroundColor: colors.muted,
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 16,
              }}
            >
              <Feather name="file-text" size={32} color={colors.mutedForeground} />
            </View>
            <Text style={{ fontSize: 17, fontWeight: "600" as const, color: colors.foreground, marginBottom: 6 }}>
              No transactions yet
            </Text>
            <Text style={{ fontSize: 14, color: colors.mutedForeground, textAlign: "center" }}>
              Tap + to add your first one.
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
          shadowOpacity: 0.45,
          shadowRadius: 14,
          shadowOffset: { width: 0, height: 6 },
          elevation: 10,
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
      <MoreMenu
        visible={showMenu}
        onClose={() => setShowMenu(false)}
        items={menuItems}
        anchorRight={16}
        anchorTop={menuAnchorTop}
      />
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
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
});
