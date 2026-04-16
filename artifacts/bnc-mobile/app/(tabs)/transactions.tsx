import { Feather } from "@expo/vector-icons";
import * as Clipboard from "expo-clipboard";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import {
  Alert,
  FlatList,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import AddTransactionModal from "@/components/AddTransactionModal";
import ConfirmModal from "@/components/ConfirmModal";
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
type DateRange = "all" | "thisMonth" | "lastMonth";

export default function TransactionsScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { transactions, deleteTransaction, clearAll, totalIncome, totalExpenses } = useTransactions();

  const [filter, setFilter] = useState<FilterType>("all");
  const [sort, setSort] = useState<SortType>("date");
  const [dateRange, setDateRange] = useState<DateRange>("all");
  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [editingTx, setEditingTx] = useState<Transaction | null>(null);

  const [confirmDelete, setConfirmDelete] = useState<Transaction | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);

  const webTopPad = Platform.OS === "web" ? 67 : 0;
  const webBottomPad = Platform.OS === "web" ? 34 : 0;

  const now = new Date();
  const thisMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const lastMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const lastMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59);

  const filtered = transactions
    .filter((t) => {
      if (filter !== "all" && t.type !== filter) return false;
      if (dateRange === "thisMonth") return new Date(t.date) >= thisMonthStart;
      if (dateRange === "lastMonth")
        return new Date(t.date) >= lastMonthStart && new Date(t.date) <= lastMonthEnd;
      return true;
    })
    .filter((t) => {
      if (!search.trim()) return true;
      const q = search.toLowerCase();
      return t.description.toLowerCase().includes(q) || t.category.toLowerCase().includes(q);
    })
    .slice()
    .sort((a, b) =>
      sort === "amount" ? b.amount - a.amount : new Date(b.date).getTime() - new Date(a.date).getTime()
    );

  // Per-client balance — net total grouped by clientName (falls back to description)
  const balanceMap = React.useMemo(() => {
    const clientTotals = new Map<string, number>();
    for (const t of transactions) {
      const key = t.clientName?.trim() || t.description;
      const contrib = t.type === "income" ? t.amount : -t.amount;
      clientTotals.set(key, (clientTotals.get(key) ?? 0) + contrib);
    }
    const map = new Map<string, number>();
    for (const t of transactions) {
      const key = t.clientName?.trim() || t.description;
      map.set(t.id, clientTotals.get(key) ?? 0);
    }
    return map;
  }, [transactions]);

  const handleEdit = (tx: Transaction) => {
    setEditingTx(tx);
    setShowModal(true);
  };

  const handleExport = async () => {
    const lines = [
      "B&C Handyman — Transaction Summary",
      `Date: ${new Date().toLocaleDateString("en-HK")}`,
      `Total Income:  ${formatHKD(totalIncome)}`,
      `Total Expenses: ${formatHKD(totalExpenses)}`,
      `Net Profit:    ${formatHKD(totalIncome - totalExpenses)}`,
      "",
      "--- Transactions ---",
      ...transactions.map(
        (t) =>
          `[${t.type === "income" ? "+" : "-"}] ${formatHKD(t.amount)}  ${t.description}  (${t.category})  ${formatDate(t.date)}`
      ),
    ].join("\n");
    await Clipboard.setStringAsync(lines);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    Alert.alert("Copied!", "Summary copied to clipboard.");
  };

  const FILTER_OPTIONS: { label: string; value: FilterType }[] = [
    { label: "All", value: "all" },
    { label: "Income", value: "income" },
    { label: "Expense", value: "expense" },
  ];

  const DATE_OPTIONS: { label: string; value: DateRange }[] = [
    { label: "All Time", value: "all" },
    { label: "This Month", value: "thisMonth" },
    { label: "Last Month", value: "lastMonth" },
  ];

  const menuAnchorTop = insets.top + 70 + webTopPad;

  const menuItems: MenuItem[] = [
    {
      label: "Add Transaction",
      icon: "plus-circle",
      onPress: () => { setEditingTx(null); setShowModal(true); },
    },
    {
      label: sort === "date" ? "Sort by Amount" : "Sort by Date",
      icon: "sliders",
      onPress: () => setSort((s) => (s === "date" ? "amount" : "date")),
    },
    {
      label: "Export Summary",
      icon: "copy",
      onPress: handleExport,
    },
    {
      label: "Clear All Transactions",
      icon: "trash-2",
      destructive: true,
      onPress: () => setConfirmClear(true),
    },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <LinearGradient
        colors={["#0F172A", "#1E293B"]}
        style={{ paddingTop: insets.top + 20 + webTopPad, paddingHorizontal: 20, paddingBottom: 16 }}
      >
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <View>
            <Text style={{ fontSize: 24, fontWeight: "800" as const, color: "#fff", letterSpacing: -0.5 }}>
              Transactions
            </Text>
            <Text style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", marginTop: 2 }}>
              {filtered.length} record{filtered.length !== 1 ? "s" : ""} · sorted by {sort}
            </Text>
          </View>
          <View style={{ flexDirection: "row", gap: 8 }}>
            <TouchableOpacity
              onPress={() => { Haptics.selectionAsync(); setShowSearch((v) => !v); }}
              style={styles.headerBtn}
              testID="search-btn"
            >
              <Feather name={showSearch ? "x" : "search"} size={18} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => { Haptics.selectionAsync(); setShowMenu(true); }}
              style={styles.headerBtn}
              testID="more-menu-btn-tx"
            >
              <Feather name="more-vertical" size={18} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>

        {showSearch && (
          <View style={[styles.searchRow, { backgroundColor: "rgba(255,255,255,0.12)", borderColor: "rgba(255,255,255,0.2)" }]}>
            <Feather name="search" size={16} color="rgba(255,255,255,0.5)" style={{ marginRight: 8 }} />
            <TextInput
              style={{ flex: 1, color: "#fff", fontSize: 15, paddingVertical: 8 }}
              placeholder="Search description or category..."
              placeholderTextColor="rgba(255,255,255,0.4)"
              value={search}
              onChangeText={setSearch}
              autoFocus
              testID="search-input"
            />
            {search.length > 0 && (
              <TouchableOpacity onPress={() => setSearch("")}>
                <Feather name="x-circle" size={16} color="rgba(255,255,255,0.5)" />
              </TouchableOpacity>
            )}
          </View>
        )}

        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6, marginBottom: 4 }}>
          {FILTER_OPTIONS.map((opt) => {
            const isActive = filter === opt.value;
            const chipColor = opt.value === "income" ? "#22C55E" : opt.value === "expense" ? "#EF4444" : colors.primary;
            return (
              <TouchableOpacity
                key={opt.value}
                style={[styles.chip, { backgroundColor: isActive ? chipColor : "rgba(255,255,255,0.1)", borderColor: isActive ? chipColor : "rgba(255,255,255,0.2)" }]}
                onPress={() => { Haptics.selectionAsync(); setFilter(opt.value); }}
              >
                <Text style={{ fontSize: 12, fontWeight: "600" as const, color: isActive ? "#fff" : "rgba(255,255,255,0.65)" }}>
                  {opt.label}
                </Text>
              </TouchableOpacity>
            );
          })}
          <View style={{ width: 1, backgroundColor: "rgba(255,255,255,0.2)", marginHorizontal: 2 }} />
          {DATE_OPTIONS.map((opt) => {
            const isActive = dateRange === opt.value;
            return (
              <TouchableOpacity
                key={opt.value}
                style={[styles.chip, { backgroundColor: isActive ? "#8B5CF6" : "rgba(255,255,255,0.1)", borderColor: isActive ? "#8B5CF6" : "rgba(255,255,255,0.2)" }]}
                onPress={() => { Haptics.selectionAsync(); setDateRange(opt.value); }}
              >
                <Text style={{ fontSize: 12, fontWeight: "600" as const, color: isActive ? "#fff" : "rgba(255,255,255,0.65)" }}>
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
          const bal = balanceMap.get(tx.id) ?? 0;
          const balPositive = bal >= 0;
          return (
            <View style={[styles.txCard, { backgroundColor: colors.card, borderRadius: 16, marginBottom: 10 }]}>
              <View
                style={{
                  width: 46, height: 46, borderRadius: 14,
                  backgroundColor: accentColor + "15",
                  alignItems: "center", justifyContent: "center",
                  marginRight: 12,
                  borderWidth: 1, borderColor: accentColor + "25",
                }}
              >
                <Feather name={isIncome ? "arrow-down-left" : "arrow-up-right"} size={20} color={accentColor} />
              </View>

              <View style={{ flex: 1 }}>
                {tx.clientName ? (
                  <Text style={{ fontSize: 10, fontWeight: "700" as const, color: "#3B82F6", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 1 }} numberOfLines={1}>
                    {tx.clientName}
                  </Text>
                ) : null}
                <Text style={{ fontSize: 15, fontWeight: "600" as const, color: colors.foreground }} numberOfLines={1}>
                  {tx.description}
                </Text>
                <Text style={{ fontSize: 12, color: colors.mutedForeground, marginTop: 3 }}>
                  {tx.category} · {formatDate(tx.date)}
                </Text>
                <View style={{
                  flexDirection: "row", alignItems: "center", gap: 4, marginTop: 5,
                  alignSelf: "flex-start",
                  backgroundColor: balPositive ? "#22C55E15" : "#EF444415",
                  borderRadius: 6, paddingHorizontal: 6, paddingVertical: 2,
                  borderWidth: 1, borderColor: balPositive ? "#22C55E25" : "#EF444425",
                }}>
                  <Feather name="credit-card" size={9} color={balPositive ? "#22C55E" : "#EF4444"} />
                  <Text style={{ fontSize: 10, fontWeight: "700" as const, color: balPositive ? "#22C55E" : "#EF4444" }}>
                    Client: {balPositive ? "" : "−"}{formatHKD(Math.abs(bal))}
                  </Text>
                </View>
              </View>

              <View style={{ alignItems: "flex-end", gap: 6, marginLeft: 8 }}>
                <Text style={{ fontSize: 15, fontWeight: "700" as const, color: accentColor }}>
                  {isIncome ? "+" : "-"}{formatHKD(tx.amount)}
                </Text>
                <View style={{ flexDirection: "row", gap: 6 }}>
                  <TouchableOpacity
                    onPress={() => handleEdit(tx)}
                    hitSlop={{ top: 10, bottom: 10, left: 8, right: 8 }}
                    style={styles.actionBtn}
                    testID={`edit-btn-${tx.id}`}
                  >
                    <Feather name="edit-2" size={13} color={colors.primary} />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
                      setConfirmDelete(tx);
                    }}
                    hitSlop={{ top: 10, bottom: 10, left: 8, right: 8 }}
                    style={[styles.actionBtn, { backgroundColor: "#EF444415", borderColor: "#EF444425" }]}
                    testID={`delete-btn-${tx.id}`}
                  >
                    <Feather name="trash-2" size={13} color="#EF4444" />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          );
        }}
        ListEmptyComponent={
          <View style={{ alignItems: "center", paddingVertical: 64 }}>
            <View style={{ width: 72, height: 72, borderRadius: 24, backgroundColor: colors.muted, alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
              <Feather name={search ? "search" : "file-text"} size={32} color={colors.mutedForeground} />
            </View>
            <Text style={{ fontSize: 17, fontWeight: "600" as const, color: colors.foreground, marginBottom: 6 }}>
              {search ? "No results found" : "No transactions yet"}
            </Text>
            <Text style={{ fontSize: 14, color: colors.mutedForeground, textAlign: "center" }}>
              {search ? `Nothing matches "${search}"` : "Tap + to add your first one."}
            </Text>
          </View>
        }
      />

      <TouchableOpacity
        style={{
          position: "absolute",
          bottom: insets.bottom + 90 + webBottomPad,
          right: 20,
          width: 58, height: 58, borderRadius: 29,
          backgroundColor: colors.primary,
          alignItems: "center", justifyContent: "center",
          shadowColor: colors.primary, shadowOpacity: 0.45, shadowRadius: 14,
          shadowOffset: { width: 0, height: 6 }, elevation: 10,
        }}
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          setEditingTx(null);
          setShowModal(true);
        }}
        testID="fab-add-tx"
      >
        <Feather name="plus" size={28} color="#fff" />
      </TouchableOpacity>

      <AddTransactionModal
        visible={showModal}
        onClose={() => { setShowModal(false); setEditingTx(null); }}
        editingTransaction={editingTx}
      />

      <MoreMenu
        visible={showMenu}
        onClose={() => setShowMenu(false)}
        items={menuItems}
        anchorRight={16}
        anchorTop={menuAnchorTop}
      />

      <ConfirmModal
        visible={confirmDelete !== null}
        title="Delete Transaction"
        message={`Remove "${confirmDelete?.description}"? This cannot be undone.`}
        confirmLabel="Delete"
        destructive
        onConfirm={() => {
          if (confirmDelete) {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
            deleteTransaction(confirmDelete.id);
          }
          setConfirmDelete(null);
        }}
        onCancel={() => setConfirmDelete(null)}
      />

      <ConfirmModal
        visible={confirmClear}
        title="Clear All Transactions"
        message="This will permanently delete every transaction. This cannot be undone."
        confirmLabel="Clear All"
        destructive
        onConfirm={() => {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
          clearAll();
          setConfirmClear(false);
        }}
        onCancel={() => setConfirmClear(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  headerBtn: {
    width: 38, height: 38, borderRadius: 19,
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center", justifyContent: "center",
  },
  searchRow: {
    flexDirection: "row", alignItems: "center",
    borderRadius: 12, paddingHorizontal: 12,
    marginBottom: 10, borderWidth: 1,
  },
  chip: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 16, borderWidth: 1.5 },
  txCard: {
    flexDirection: "row", alignItems: "center", padding: 14,
    shadowColor: "#000", shadowOpacity: 0.08, shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 }, elevation: 3,
  },
  actionBtn: {
    width: 30, height: 30, borderRadius: 8,
    backgroundColor: "#EA580C15", borderWidth: 1, borderColor: "#EA580C25",
    alignItems: "center", justifyContent: "center",
  },
});
