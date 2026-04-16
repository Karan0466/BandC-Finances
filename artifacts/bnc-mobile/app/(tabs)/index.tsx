import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import AddTransactionModal from "@/components/AddTransactionModal";
import ConfirmModal from "@/components/ConfirmModal";
import MoreMenu, { MenuItem } from "@/components/MoreMenu";
import { useTransactions } from "@/context/TransactionContext";
import { useColors } from "@/hooks/useColors";

function formatHKD(amount: number) {
  return "HK$" + amount.toLocaleString("en-HK", { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}

function formatHKDShort(amount: number) {
  if (amount >= 1000000) return `HK$${(amount / 1000000).toFixed(1)}M`;
  if (amount >= 1000) return `HK$${(amount / 1000).toFixed(0)}k`;
  return `HK$${amount}`;
}

function KPICard({
  label,
  value,
  color,
  icon,
}: {
  label: string;
  value: string;
  color: string;
  icon: keyof typeof Feather.glyphMap;
}) {
  const colors = useColors();
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.card,
        borderRadius: 18,
        overflow: "hidden",
        shadowColor: color,
        shadowOpacity: 0.15,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 4 },
        elevation: 4,
      }}
    >
      <View style={{ padding: 16 }}>
        <View
          style={{
            width: 38,
            height: 38,
            borderRadius: 12,
            backgroundColor: color + "20",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 12,
          }}
        >
          <Feather name={icon} size={18} color={color} />
        </View>
        <Text style={{ fontSize: 21, fontWeight: "800" as const, color, marginBottom: 3, letterSpacing: -0.3 }}>
          {value}
        </Text>
        <Text style={{ fontSize: 12, color: colors.mutedForeground, fontWeight: "500" as const }}>{label}</Text>
      </View>
      <View style={{ height: 3, backgroundColor: color + "30" }}>
        <View style={{ width: "60%", height: 3, backgroundColor: color, borderRadius: 2 }} />
      </View>
    </View>
  );
}

function MiniBar({
  month, income, expense, max, onPress, selected,
}: {
  month: string;
  income: number;
  expense: number;
  max: number;
  onPress: () => void;
  selected: boolean;
}) {
  const colors = useColors();
  const barMax = max || 1;
  return (
    <TouchableOpacity onPress={onPress} style={{ alignItems: "center", flex: 1 }} activeOpacity={0.7}>
      <View style={{ flexDirection: "row", alignItems: "flex-end", height: 64, gap: 3 }}>
        <View style={{ width: 9, height: Math.max(4, (income / barMax) * 64), backgroundColor: "#22C55E", borderRadius: 4, opacity: selected ? 1 : 0.65 }} />
        <View style={{ width: 9, height: Math.max(4, (expense / barMax) * 64), backgroundColor: "#EF4444", borderRadius: 4, opacity: selected ? 1 : 0.65 }} />
      </View>
      <Text style={{ fontSize: 9, color: selected ? colors.primary : colors.mutedForeground, marginTop: 5, fontWeight: selected ? "700" as const : "500" as const }}>{month}</Text>
      {selected && (
        <View style={{ width: 5, height: 5, borderRadius: 3, backgroundColor: colors.primary, marginTop: 2 }} />
      )}
    </TouchableOpacity>
  );
}

function getMonthOptions() {
  const now = new Date();
  const opts: Array<{ label: string; year: number; month: number }> = [];
  for (let i = 0; i < 6; i++) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    opts.push({
      label: d.toLocaleString("default", { month: "short" }),
      year: d.getFullYear(),
      month: d.getMonth(),
    });
  }
  return opts;
}

export default function OverviewScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { transactions, clearAll, isLoading } = useTransactions();
  const [showModal, setShowModal] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const [selectedBarIdx, setSelectedBarIdx] = useState(0);

  const monthOptions = getMonthOptions();

  const monthlyData = React.useMemo(() => {
    const months: Record<string, { income: number; expense: number }> = {};
    transactions.forEach((tx) => {
      const d = new Date(tx.date);
      const key = `${d.getFullYear()}-${d.getMonth()}`;
      if (!months[key]) months[key] = { income: 0, expense: 0 };
      if (tx.type === "income") months[key].income += tx.amount;
      else months[key].expense += tx.amount;
    });
    return monthOptions.map((opt) => {
      const key = `${opt.year}-${opt.month}`;
      return {
        month: opt.label,
        year: opt.year,
        monthNum: opt.month,
        ...(months[key] ?? { income: 0, expense: 0 }),
      };
    }).reverse();
  }, [transactions, monthOptions]);

  const maxBar = Math.max(...monthlyData.map((m) => Math.max(m.income, m.expense)), 1);

  const selectedBarData = monthlyData[selectedBarIdx] ?? { income: 0, expense: 0, month: "" };

  const filteredTransactions = React.useMemo(() => {
    const opt = monthOptions[monthOptions.length - 1 - selectedBarIdx];
    return transactions.filter((tx) => {
      const d = new Date(tx.date);
      return d.getFullYear() === opt.year && d.getMonth() === opt.month;
    });
  }, [transactions, selectedBarIdx, monthOptions]);

  const totalIncome = filteredTransactions.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const totalExpenses = filteredTransactions.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const netProfit = totalIncome - totalExpenses;
  const margin = totalIncome > 0 ? Math.round((netProfit / totalIncome) * 100) : 0;

  const selectedMonthLabel = monthOptions[monthOptions.length - 1 - selectedBarIdx]
    ? monthOptions[monthOptions.length - 1 - selectedBarIdx].label +
      " " +
      monthOptions[monthOptions.length - 1 - selectedBarIdx].year
    : "";

  const webTopPad = Platform.OS === "web" ? 67 : 0;
  const webBottomPad = Platform.OS === "web" ? 34 : 0;
  const menuAnchorTop = insets.top + 60 + webTopPad;

  const menuItems: MenuItem[] = [
    { label: "Add Transaction", icon: "plus-circle", onPress: () => setShowModal(true) },
    { label: "Clear All Data", icon: "trash-2", destructive: true, onPress: () => setConfirmClear(true) },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: insets.bottom + 100 + webBottomPad }}
        showsVerticalScrollIndicator={false}
      >
        <LinearGradient
          colors={["#0F172A", "#1E293B"]}
          style={{
            paddingTop: insets.top + 20 + webTopPad,
            paddingHorizontal: 20,
            paddingBottom: 28,
          }}
        >
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
            <View>
              <Text style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", fontWeight: "500" as const, marginBottom: 4 }}>
                B&C Handyman
              </Text>
              <Text style={{ fontSize: 26, fontWeight: "800" as const, color: "#fff", letterSpacing: -0.5 }}>
                Dashboard
              </Text>
              <Text style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginTop: 2 }}>
                {selectedMonthLabel}
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => { Haptics.selectionAsync(); setShowMenu(true); }}
              style={{
                width: 44, height: 44, borderRadius: 22,
                backgroundColor: "rgba(255,255,255,0.12)",
                alignItems: "center", justifyContent: "center",
              }}
              testID="more-menu-btn"
            >
              <Feather name="more-vertical" size={22} color="#fff" />
            </TouchableOpacity>
          </View>
        </LinearGradient>

        <View style={{ paddingHorizontal: 16, marginTop: -12 }}>
          {isLoading ? (
            <View style={{ alignItems: "center", paddingVertical: 48 }}>
              <Text style={{ color: colors.mutedForeground, fontSize: 14 }}>Loading…</Text>
            </View>
          ) : (
            <>
              <View style={{ flexDirection: "row", gap: 10, marginBottom: 10 }}>
                <KPICard label="Revenue" value={formatHKD(totalIncome)} color="#22C55E" icon="trending-up" />
                <KPICard label="Expenses" value={formatHKD(totalExpenses)} color="#EF4444" icon="trending-down" />
              </View>
              <View style={{ flexDirection: "row", gap: 10, marginBottom: 20 }}>
                <KPICard label="Net Profit" value={formatHKD(netProfit)} color={colors.primary} icon="dollar-sign" />
                <KPICard label="Margin" value={`${margin}%`} color="#8B5CF6" icon="percent" />
              </View>

              <View style={[styles.card, { backgroundColor: colors.card, borderRadius: 18, padding: 18, marginBottom: 20 }]}>
                <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                  <Text style={{ fontSize: 15, fontWeight: "700" as const, color: colors.foreground }}>Monthly Overview</Text>
                  <View style={{ flexDirection: "row", gap: 12 }}>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
                      <View style={{ width: 8, height: 8, borderRadius: 2, backgroundColor: "#22C55E" }} />
                      <Text style={{ fontSize: 11, color: colors.mutedForeground, fontWeight: "500" as const }}>Income</Text>
                    </View>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 5 }}>
                      <View style={{ width: 8, height: 8, borderRadius: 2, backgroundColor: "#EF4444" }} />
                      <Text style={{ fontSize: 11, color: colors.mutedForeground, fontWeight: "500" as const }}>Expense</Text>
                    </View>
                  </View>
                </View>

                {selectedBarData.income > 0 || selectedBarData.expense > 0 ? (
                  <View style={{
                    backgroundColor: colors.background,
                    borderRadius: 10,
                    padding: 10,
                    marginBottom: 14,
                    flexDirection: "row",
                    justifyContent: "space-around",
                  }}>
                    <View style={{ alignItems: "center" }}>
                      <Text style={{ fontSize: 10, color: "#22C55E", fontWeight: "600" as const, marginBottom: 2 }}>INCOME</Text>
                      <Text style={{ fontSize: 14, fontWeight: "800" as const, color: "#22C55E" }}>{formatHKDShort(selectedBarData.income)}</Text>
                    </View>
                    <View style={{ width: 1, backgroundColor: colors.border }} />
                    <View style={{ alignItems: "center" }}>
                      <Text style={{ fontSize: 10, color: "#EF4444", fontWeight: "600" as const, marginBottom: 2 }}>EXPENSES</Text>
                      <Text style={{ fontSize: 14, fontWeight: "800" as const, color: "#EF4444" }}>{formatHKDShort(selectedBarData.expense)}</Text>
                    </View>
                    <View style={{ width: 1, backgroundColor: colors.border }} />
                    <View style={{ alignItems: "center" }}>
                      <Text style={{ fontSize: 10, color: colors.primary, fontWeight: "600" as const, marginBottom: 2 }}>PROFIT</Text>
                      <Text style={{ fontSize: 14, fontWeight: "800" as const, color: colors.primary }}>
                        {formatHKDShort(selectedBarData.income - selectedBarData.expense)}
                      </Text>
                    </View>
                  </View>
                ) : null}

                <View style={{ flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between" }}>
                  {monthlyData.map((m, idx) => (
                    <MiniBar
                      key={m.month + idx}
                      month={m.month}
                      income={m.income}
                      expense={m.expense}
                      max={maxBar}
                      selected={idx === selectedBarIdx}
                      onPress={() => {
                        Haptics.selectionAsync();
                        setSelectedBarIdx(idx);
                      }}
                    />
                  ))}
                </View>
              </View>

              {filteredTransactions.length > 0 && (
                <View style={[styles.card, { backgroundColor: colors.card, borderRadius: 18, padding: 18, marginBottom: 20 }]}>
                  <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                    <Text style={{ fontSize: 15, fontWeight: "700" as const, color: colors.foreground }}>Recent Activity</Text>
                    <Text style={{ fontSize: 12, color: colors.primary, fontWeight: "600" as const }}>
                      {filteredTransactions.length} entries
                    </Text>
                  </View>
                  {filteredTransactions.slice(0, 8).map((tx, idx) => (
                    <View
                      key={tx.id}
                      style={{
                        flexDirection: "row",
                        justifyContent: "space-between",
                        alignItems: "center",
                        paddingVertical: 11,
                        borderBottomWidth: idx < Math.min(filteredTransactions.length, 8) - 1 ? StyleSheet.hairlineWidth : 0,
                        borderBottomColor: colors.border,
                      }}
                    >
                      <View style={{ flexDirection: "row", alignItems: "center", flex: 1 }}>
                        <View
                          style={{
                            width: 38, height: 38, borderRadius: 12,
                            backgroundColor: tx.type === "income" ? "#22C55E15" : "#EF444415",
                            alignItems: "center", justifyContent: "center",
                            marginRight: 12,
                            borderWidth: 1,
                            borderColor: tx.type === "income" ? "#22C55E25" : "#EF444425",
                          }}
                        >
                          <Feather
                            name={tx.type === "income" ? "arrow-down-left" : "arrow-up-right"}
                            size={15}
                            color={tx.type === "income" ? "#22C55E" : "#EF4444"}
                          />
                        </View>
                        <View style={{ flex: 1 }}>
                          <Text style={{ fontSize: 14, fontWeight: "600" as const, color: colors.foreground }} numberOfLines={1}>
                            {tx.description}
                          </Text>
                          <Text style={{ fontSize: 11, color: colors.mutedForeground, marginTop: 1 }}>{tx.category}</Text>
                        </View>
                      </View>
                      <Text style={{
                        fontSize: 15, fontWeight: "700" as const,
                        color: tx.type === "income" ? "#22C55E" : "#EF4444",
                        marginLeft: 8,
                      }}>
                        {tx.type === "income" ? "+" : "-"}{formatHKD(tx.amount)}
                      </Text>
                    </View>
                  ))}
                </View>
              )}

              {filteredTransactions.length === 0 && (
                <View style={{ alignItems: "center", paddingVertical: 48 }}>
                  <View style={{
                    width: 72, height: 72, borderRadius: 24,
                    backgroundColor: colors.muted,
                    alignItems: "center", justifyContent: "center",
                    marginBottom: 16,
                  }}>
                    <Feather name="inbox" size={32} color={colors.mutedForeground} />
                  </View>
                  <Text style={{ fontSize: 17, fontWeight: "600" as const, color: colors.foreground, marginBottom: 6 }}>
                    No transactions
                  </Text>
                  <Text style={{ fontSize: 14, color: colors.mutedForeground, textAlign: "center" }}>
                    No data for {selectedMonthLabel}
                  </Text>
                </View>
              )}
            </>
          )}
        </View>
      </ScrollView>

      <TouchableOpacity
        style={{
          position: "absolute",
          bottom: insets.bottom + 90 + webBottomPad,
          right: 20,
          width: 58, height: 58,
          borderRadius: 29,
          backgroundColor: colors.primary,
          alignItems: "center", justifyContent: "center",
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
        testID="fab-add"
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
      <ConfirmModal
        visible={confirmClear}
        title="Clear All Data"
        message="This will permanently delete all transactions. This cannot be undone."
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
  card: {
    shadowColor: "#000",
    shadowOpacity: 0.07,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
});
