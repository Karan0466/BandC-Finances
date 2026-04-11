import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

export type TransactionType = "income" | "expense";

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  description: string;
  category: string;
  date: string;
}

interface TransactionContextValue {
  transactions: Transaction[];
  loading: boolean;
  addTransaction: (tx: Omit<Transaction, "id" | "date">) => Promise<void>;
  updateTransaction: (id: string, tx: Omit<Transaction, "id" | "date">) => Promise<void>;
  deleteTransaction: (id: string) => Promise<void>;
  clearAll: () => Promise<void>;
  totalIncome: number;
  totalExpenses: number;
  netProfit: number;
  refresh: () => Promise<void>;
}

const API_BASE = `https://${process.env.EXPO_PUBLIC_DOMAIN}/api`;

const TransactionContext = createContext<TransactionContextValue | null>(null);

export function TransactionProvider({ children }: { children: React.ReactNode }) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/transactions`);
      if (res.ok) {
        const data: Transaction[] = await res.json();
        setTransactions(data);
      }
    } catch (e) {
      console.warn("Failed to fetch transactions", e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  const addTransaction = useCallback(async (tx: Omit<Transaction, "id" | "date">) => {
    const newId = `TRX-${Date.now()}`;
    const date = new Date().toISOString().split("T")[0];
    const body = { ...tx, id: newId, date };
    try {
      const res = await fetch(`${API_BASE}/transactions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (res.ok) {
        const created: Transaction = await res.json();
        setTransactions((prev) => [created, ...prev]);
      }
    } catch (e) {
      console.warn("Failed to add transaction", e);
    }
  }, []);

  const updateTransaction = useCallback(async (id: string, tx: Omit<Transaction, "id" | "date">) => {
    try {
      const existing = transactions.find((t) => t.id === id);
      const res = await fetch(`${API_BASE}/transactions/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...tx, date: existing?.date ?? new Date().toISOString().split("T")[0] }),
      });
      if (res.ok) {
        const updated: Transaction = await res.json();
        setTransactions((prev) => prev.map((t) => t.id === id ? updated : t));
      }
    } catch (e) {
      console.warn("Failed to update transaction", e);
    }
  }, [transactions]);

  const deleteTransaction = useCallback(async (id: string) => {
    try {
      await fetch(`${API_BASE}/transactions/${id}`, { method: "DELETE" });
      setTransactions((prev) => prev.filter((t) => t.id !== id));
    } catch (e) {
      console.warn("Failed to delete transaction", e);
    }
  }, []);

  const clearAll = useCallback(async () => {
    try {
      await fetch(`${API_BASE}/transactions`, { method: "DELETE" });
      setTransactions([]);
    } catch (e) {
      console.warn("Failed to clear transactions", e);
    }
  }, []);

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + t.amount, 0);

  const totalExpenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + t.amount, 0);

  const netProfit = totalIncome - totalExpenses;

  return (
    <TransactionContext.Provider value={{
      transactions, loading,
      addTransaction, updateTransaction, deleteTransaction, clearAll,
      totalIncome, totalExpenses, netProfit,
      refresh,
    }}>
      {children}
    </TransactionContext.Provider>
  );
}

export function useTransactions() {
  const ctx = useContext(TransactionContext);
  if (!ctx) throw new Error("useTransactions must be used inside TransactionProvider");
  return ctx;
}
