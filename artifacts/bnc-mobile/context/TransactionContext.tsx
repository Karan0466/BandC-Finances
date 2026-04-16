import React, { createContext, useCallback, useContext } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  useListTransactions,
  useCreateTransaction,
  useUpdateTransaction,
  useDeleteTransaction,
  getListTransactionsQueryKey,
  listTransactions as listTransactionsFetch,
  deleteTransaction as deleteTransactionFetch,
} from "@workspace/api-client-react";
import type { Transaction as ApiTransaction } from "@workspace/api-client-react";

export type TransactionType = "income" | "expense";

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  clientName?: string | null;
  description: string;
  category: string;
  date: string;
}

interface TransactionContextValue {
  transactions: Transaction[];
  isLoading: boolean;
  addTransaction: (tx: Omit<Transaction, "id" | "date">) => Promise<void>;
  updateTransaction: (id: string, tx: Omit<Transaction, "id" | "date">) => Promise<void>;
  deleteTransaction: (id: string) => Promise<void>;
  clearAll: () => Promise<void>;
  totalIncome: number;
  totalExpenses: number;
  netProfit: number;
  refresh: () => Promise<void>;
}

const TransactionContext = createContext<TransactionContextValue | null>(null);

function mapApiTransaction(t: ApiTransaction): Transaction {
  return {
    id: t.id,
    type: t.type as TransactionType,
    amount: t.amount,
    clientName: t.clientName ?? null,
    description: t.description,
    category: t.category,
    date: t.date,
  };
}

export function TransactionProvider({ children }: { children: React.ReactNode }) {
  const queryClient = useQueryClient();
  const { data: rawTransactions = [], isLoading } = useListTransactions({
    query: { queryKey: getListTransactionsQueryKey(), refetchInterval: 15000 },
  });
  const createMutation = useCreateTransaction();
  const updateMutation = useUpdateTransaction();
  const deleteMutation = useDeleteTransaction();

  const transactions: Transaction[] = rawTransactions.map(mapApiTransaction);

  const invalidate = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: getListTransactionsQueryKey() });
  }, [queryClient]);

  const refresh = useCallback(async () => {
    invalidate();
  }, [invalidate]);

  const addTransaction = useCallback(
    async (tx: Omit<Transaction, "id" | "date">) => {
      const id = Date.now().toString() + Math.random().toString(36).substr(2, 9);
      await createMutation.mutateAsync({
        data: {
          id,
          type: tx.type,
          amount: tx.amount,
          clientName: tx.clientName ?? undefined,
          description: tx.description,
          category: tx.category,
          date: new Date().toISOString(),
        },
      });
      invalidate();
    },
    [createMutation, invalidate]
  );

  const updateTransaction = useCallback(
    async (id: string, tx: Omit<Transaction, "id" | "date">) => {
      await updateMutation.mutateAsync({
        id,
        data: {
          type: tx.type,
          amount: tx.amount,
          clientName: tx.clientName ?? undefined,
          description: tx.description,
          category: tx.category,
        },
      });
      invalidate();
    },
    [updateMutation, invalidate]
  );

  const deleteTransactionById = useCallback(
    async (id: string) => {
      await deleteMutation.mutateAsync({ id });
      invalidate();
    },
    [deleteMutation, invalidate]
  );

  const clearAll = useCallback(async () => {
    const allTxs = await listTransactionsFetch();
    await Promise.all(allTxs.map((t) => deleteTransactionFetch(t.id)));
    invalidate();
  }, [invalidate]);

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
        isLoading,
        addTransaction,
        updateTransaction,
        deleteTransaction: deleteTransactionById,
        clearAll,
        totalIncome,
        totalExpenses,
        netProfit,
        refresh,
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
