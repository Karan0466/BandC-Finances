import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import AddTransactionModal from "@/components/AddTransactionModal";
import { useTransactions } from "@/context/TransactionContext";
import { useColors } from "@/hooks/useColors";

function formatHKD(amount: number) {
  return "HK$" + amount.toLocaleString("en-HK", { minimumFractionDigits: 0, maximumFractionDigits: 0 });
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
        borderRadius: 16,
        padding: 16,
        shadowColor: "#000",
        shadowOpacity: 0.06,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 2 },
        elevation: 2,
      }}
    >
      <View
        style={{
          width: 36,
          height: 36,
          borderRadius: 10,
          backgroundColor: color + "18",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 10,
        }}
      >
        <Feather name={icon} size={18} color={color} />
      </View>
      <Text style={{ fontSize: 20, fontWeight: "700" as const, color: color, marginBottom: 2 }}>{value}</Text>
      <Text style={{ fontSize: 12, color: colors.mutedForeground, fontWeight: "500" as const }}>{label}</Text>
    </View>
  );
}

function MiniBar({ month, income, expense, max }: { month: string; income: number; expense: number; max: number }) {
  const colors = useColors();
  const barMax = max || 1;
  return (
    <View style={{ alignItems: "center", flex: 1 }}>
      <View style={{ flexDirection: "row", alignItems: "flex-end", height: 60, gap: 2 }}>
        <View style={{ width: 8, height: Math.max(4, (income / barMax) * 60), backgroundColor: "#22C55E", borderRadius: 3 }} />
        <View style={{ width: 8, height: Math.max(4, (expense / barMax) * 60), backgroundColor: "#EF4444", borderRadius: 3 }} />
      </View>
      <Text style={{ fontSize: 9, color: colors.mutedForeground, marginTop: 4 }}>{month}</Text>
    </View>
  );
}

export default function OverviewScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { transactions, totalIncome, totalExpenses, netProfit } = useTransactions();
  const [showModal, setShowModal] = useState(false);

  const recentTxs = transactions.slice(0, 8);

  const monthlyData = React.useMemo(() => {
    const months: Record<string, { income: number; expense: number }> = {};
    transactions.forEach((tx) => {
      const d = new Date(tx.date);
      const key = d.toLocaleString("default", { month: "short" });
      if (!months[key]) months[key] = { income: 0, expense: 0 };
      if (tx.type === "income") months[key].income += tx.amount;
      else months[key].expense += tx.amount;
    });
    const last6: Array<{ month: string; income: number; expense: number }> = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      const key = d.toLocaleString("default", { month: "short" });
      last6.push({ month: key, ...(months[key] ?? { income: 0, expense: 0 }) });
    }
    return last6;
  }, [transactions]);

  const maxBar = Math.max(...monthlyData.map((m) => Math.max(m.income, m.expense)), 1);

  const margin = totalIncome > 0 ? Math.round((netProfit / totalIncome) * 100) : 0;

  const webTopPad = Platform.OS === "web" ? 67 : 0;
  const webBottomPad = Platform.OS === "web" ? 34 : 0;

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView
        contentContainerStyle={{
          paddingTop: insets.top + 16 + webTopPad,
          paddingBottom: insets.bottom + 100 + webBottomPad,
          paddingHorizontal: 16,
        }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <View>
            <Text style={{ fontSize: 22, fontWeight: "800" as const, color: colors.foreground }}>Dashboard</Text>
            <Text style={{ fontSize: 13, color: colors.mutedForeground, marginTop: 2 }}>B&C Handyman</Text>
          </View>
          <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: colors.primary, alignItems: "center", justifyContent: "center" }}>
            <Text style={{ color: "#fff", fontWeight: "700" as const, fontSize: 16 }}>B</Text>
          </View>
        </View>

        <View style={{ flexDirection: "row", gap: 10, marginBottom: 10 }}>
          <KPICard label="Revenue" value={formatHKD(totalIncome)} color="#22C55E" icon="trending-up" />
          <KPICard label="Expenses" value={formatHKD(totalExpenses)} color="#EF4444" icon="trending-down" />
        </View>
        <View style={{ flexDirection: "row", gap: 10, marginBottom: 20 }}>
          <KPICard label="Net Profit" value={formatHKD(netProfit)} color={colors.primary} icon="dollar-sign" />
          <KPICard label="Margin" value={`${margin}%`} color="#8B5CF6" icon="percent" />
        </View>

        <View style={[styles.card, { backgroundColor: colors.card, borderRadius: 16, padding: 16, marginBottom: 20 }]}>
          <Text style={{ fontSize: 15, fontWeight: "700" as const, color: colors.foreground, marginBottom: 16 }}>
            Monthly Overview
          </Text>
          <View style={{ flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between" }}>
            {monthlyData.map((m) => (
              <MiniBar key={m.month} month={m.month} income={m.income} expense={m.expense} max={maxBar} />
            ))}
          </View>
          <View style={{ flexDirection: "row", gap: 16, marginTop: 12 }}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
              <View style={{ width: 10, height: 10, borderRadius: 3, backgroundColor: "#22C55E" }} />
              <Text style={{ fontSize: 12, color: colors.mutedForeground }}>Income</Text>
            </View>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
              <View style={{ width: 10, height: 10, borderRadius: 3, backgroundColor: "#EF4444" }} />
              <Text style={{ fontSize: 12, color: colors.mutedForeground }}>Expense</Text>
            </View>
          </View>
        </View>

        {recentTxs.length > 0 && (
          <View style={[styles.card, { backgroundColor: colors.card, borderRadius: 16, padding: 16, marginBottom: 20 }]}>
            <Text style={{ fontSize: 15, fontWeight: "700" as const, color: colors.foreground, marginBottom: 12 }}>Recent</Text>
            {recentTxs.map((tx, idx) => (
              <View
                key={tx.id}
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingVertical: 10,
                  borderBottomWidth: idx < recentTxs.length - 1 ? 1 : 0,
                  borderBottomColor: colors.border,
                }}
              >
                <View style={{ flexDirection: "row", alignItems: "center", flex: 1 }}>
                  <View
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      backgroundColor: tx.type === "income" ? "#22C55E18" : "#EF444418",
                      alignItems: "center",
                      justifyContent: "center",
                      marginRight: 10,
                    }}
                  >
                    <Feather
                      name={tx.type === "income" ? "arrow-down-left" : "arrow-up-right"}
                      size={16}
                      color={tx.type === "income" ? "#22C55E" : "#EF4444"}
                    />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 14, fontWeight: "600" as const, color: colors.foreground }} numberOfLines={1}>
                      {tx.description}
                    </Text>
                    <Text style={{ fontSize: 12, color: colors.mutedForeground }}>{tx.category}</Text>
                  </View>
                </View>
                <Text
                  style={{
                    fontSize: 15,
                    fontWeight: "700" as const,
                    color: tx.type === "income" ? "#22C55E" : "#EF4444",
                    marginLeft: 8,
                  }}
                >
                  {tx.type === "income" ? "+" : "-"}
                  {formatHKD(tx.amount)}
                </Text>
              </View>
            ))}
          </View>
        )}

        {recentTxs.length === 0 && (
          <View style={{ alignItems: "center", paddingVertical: 48 }}>
            <Feather name="inbox" size={40} color={colors.mutedForeground} />
            <Text style={{ fontSize: 16, color: colors.mutedForeground, marginTop: 12, textAlign: "center" }}>
              No transactions yet.{"\n"}Tap + to add your first one.
            </Text>
          </View>
        )}
      </ScrollView>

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
        testID="fab-add"
      >
        <Feather name="plus" size={28} color="#fff" />
      </TouchableOpacity>

      <AddTransactionModal visible={showModal} onClose={() => setShowModal(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
});
