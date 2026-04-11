import AsyncStorage from "@react-native-async-storage/async-storage";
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
  addTransaction: (tx: Omit<Transaction, "id" | "date">) => void;
  updateTransaction: (id: string, tx: Omit<Transaction, "id" | "date">) => void;
  deleteTransaction: (id: string) => void;
  clearAll: () => void;
  totalIncome: number;
  totalExpenses: number;
  netProfit: number;
}

const STORAGE_KEY = "bnc_transactions";

const TransactionContext = createContext<TransactionContextValue | null>(null);

export function TransactionProvider({ children }: { children: React.ReactNode }) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((raw) => {
      if (raw) setTransactions(JSON.parse(raw));
    });
  }, []);

  const persist = useCallback((txs: Transaction[]) => {
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(txs));
  }, []);

  const addTransaction = useCallback(
    (tx: Omit<Transaction, "id" | "date">) => {
      const newTx: Transaction = {
        ...tx,
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        date: new Date().toISOString(),
      };
      setTransactions((prev) => {
        const updated = [newTx, ...prev];
        persist(updated);
        return updated;
      });
    },
    [persist]
  );

  const updateTransaction = useCallback(
    (id: string, tx: Omit<Transaction, "id" | "date">) => {
      setTransactions((prev) => {
        const updated = prev.map((t) =>
          t.id === id ? { ...t, ...tx } : t
        );
        persist(updated);
        return updated;
      });
    },
    [persist]
  );

  const deleteTransaction = useCallback(
    (id: string) => {
      setTransactions((prev) => {
        const updated = prev.filter((t) => t.id !== id);
        persist(updated);
        return updated;
      });
    },
    [persist]
  );

  const clearAll = useCallback(() => {
    setTransactions([]);
    persist([]);
  }, [persist]);

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + t.amount, 0);

  const totalExpenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + t.amount, 0);

  const netProfit = totalIncome - totalExpenses;

  return (
    <TransactionContext.Provider
      value={{
        transactions,
        addTransaction,
        updateTransaction,
        deleteTransaction,
        clearAll,
        totalIncome,
        totalExpenses,
        netProfit,
      }}
    >
      {children}
    </TransactionContext.Provider>
  );
}

export function useTransactions() {
  const ctx = useContext(TransactionContext);
  if (!ctx) throw new Error("useTransactions must be used inside TransactionProvider");
  return ctx;
}
