"use client";

/*
  DataContext.tsx

  - Provides a React context that holds app-wide data: transactions and tasks.
  - Exposes helper functions to fetch and mutate that data via a simple serverless API.
  - This file is intentionally written in a beginner-friendly style with comments.

  Notes for later (important):
  - The API URL and AUTH token are currently hard-coded for convenience (copied from the original project).
    For a production app you should store secrets in environment variables (e.g. process.env.NEXT_PUBLIC_API_BASE)
    and never commit them to source control.
*/

import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { toast } from "sonner"; // lightweight toast notifications
import { supabase } from "../utils/supabase/client";

/**
 * Transaction represents a single financial record (expense or income).
 * Keep this type simple and explicit so TypeScript helps catch mistakes.
 */
export interface Transaction {
  id: string;
  description: string;
  amount: number;
  category: string;
  date: string;
  type: "expense" | "income";
  createdAt: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: "low" | "medium" | "high";
  date: string;
  time: string | null;
  duration: number;
  completed: boolean;
  createdAt: string;
}

interface DataContextType {
  transactions: Transaction[];
  tasks: Task[];
  isLoading: boolean;
  fetchTransactions: () => Promise<void>;
  fetchTasks: () => Promise<void>;
  addTransaction: (transaction: Omit<Transaction, "id" | "createdAt">) => Promise<void>;
  deleteTransaction: (id: string) => Promise<void>;
  addTask: (task: Omit<Task, "id" | "completed" | "createdAt">) => Promise<void>;
  updateTask: (id: string, updates: Partial<Task>) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  refreshAll: () => Promise<void>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

/**
 * API Configuration
 * Now using environment variables from .env.local for safe, secure configuration.
 * These are loaded from NEXT_PUBLIC_* which are safe to expose client-side.
 */
const API_BASE = process.env.NEXT_PUBLIC_API_BASE;
const AUTH_HEADER = `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`;

if (!API_BASE) {
  console.warn(
    "Warning: NEXT_PUBLIC_API_BASE is not set in .env.local. API calls may fail."
  );
}

/**
 * DataProvider wraps your app and provides the data context.
 * It keeps local state and provides convenience methods to interact with the backend API.
 */
export function DataProvider({ children }: { children: ReactNode }) {
  // Local state for the two main pieces of data the app needs
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  /**
   * fetchTransactions
   * - Calls the API to retrieve transactions and updates state.
   * - We wrap the call in try/catch to avoid app crashes when the API is down.
   */
  const fetchTransactions = useCallback(async () => {
    try {
      const response = await fetch(`${API_BASE}/transactions`, {
        headers: { Authorization: AUTH_HEADER },
      });
      const data = await response.json();
      if (data.success) {
        setTransactions(data.transactions);
      } else {
        console.error("Error fetching transactions:", data.error);
      }
    } catch (error) {
      // For beginners: log errors instead of throwing so UI can still render
      console.error("Error connecting to server:", error);
    }
  }, []);

  /**
   * fetchTasks - similar to fetchTransactions but for tasks
   */
  const fetchTasks = useCallback(async () => {
    const candidates: string[] = [];
    if (API_BASE) {
      candidates.push(`${API_BASE}/tasks`);
      // If API_BASE already contains a function name like '/make-server-*' try a couple fallbacks
      const fnMatch = API_BASE.match(/(\/make-server-[^\/]+)$/);
      if (fnMatch) {
        const withoutFn = API_BASE.replace(fnMatch[1], "");
        candidates.push(`${withoutFn}/tasks`);
        candidates.push(`${withoutFn}${fnMatch[1]}/tasks`);
      } else {
        // also try a plain /tasks on the domain root functions path
        candidates.push(`${API_BASE.replace(/\/functions\/v1.*$/, "/functions/v1")}/tasks`);
      }
    } else {
      console.error("fetchTasks: API_BASE not configured");
      return;
    }

    for (const url of candidates) {
      try {
        // attempt the request and accept multiple shapes of response
        console.info("fetchTasks: trying", url);
        const response = await fetch(url, { headers: { Authorization: AUTH_HEADER } });
        if (!response.ok) {
          console.warn(`fetchTasks: ${url} returned status ${response.status}`);
          continue;
        }

        const data = await response.json();
        if (Array.isArray(data)) {
          setTasks(data);
          return;
        }

        if (data && data.tasks && Array.isArray(data.tasks)) {
          setTasks(data.tasks);
          return;
        }

        console.warn("fetchTasks: unexpected response shape from", url, data);
      } catch (error) {
        console.warn("fetchTasks: error trying", url, error);
        // try next candidate
      }
    }
    console.error("fetchTasks: all candidate endpoints failed. Check NEXT_PUBLIC_API_BASE and function deployment.");
  }, []);

  /**
   * refreshAll - convenience function to reload both datasets.
   * Used by pages to make sure they display up-to-date info.
   */
  const refreshAll = useCallback(async () => {
    setIsLoading(true);
    await Promise.all([fetchTransactions(), fetchTasks()]);
    setIsLoading(false);
  }, [fetchTransactions, fetchTasks]);

  /**
   * addTransaction
   * - sends a POST request with a new transaction
   * - uses toast notifications to let the user know what happened
   */
  const addTransaction = useCallback(
    async (transaction: Omit<Transaction, "id" | "createdAt">) => {
      try {
        const response = await fetch(`${API_BASE}/transactions`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: AUTH_HEADER,
          },
          body: JSON.stringify(transaction),
        });
        const data = await response.json();
        if (data.success) {
          toast.success(
            transaction.type === "expense" ? "Despesa adicionada!" : "Entrada adicionada!"
          );
          // reload transactions from server to keep client state consistent
          await fetchTransactions();
        } else {
          toast.error("Erro ao adicionar transação");
          console.error("Error adding transaction:", data.error);
        }
      } catch (error) {
        toast.error("Erro ao conectar com o servidor");
        console.error("Error adding transaction:", error);
      }
    },
    [fetchTransactions]
  );

  /**
   * deleteTransaction - removes a transaction by id on the server
   */
  const deleteTransaction = useCallback(
    async (id: string) => {
      try {
        const response = await fetch(`${API_BASE}/transactions/${id}`, {
          method: "DELETE",
          headers: { Authorization: AUTH_HEADER },
        });
        const data = await response.json();
        if (data.success) {
          toast.success("Transação removida!");
          await fetchTransactions();
        } else {
          toast.error("Erro ao remover transação");
          console.error("Error deleting transaction:", data.error);
        }
      } catch (error) {
        toast.error("Erro ao conectar com o servidor");
        console.error("Error deleting transaction:", error);
      }
    },
    [fetchTransactions]
  );

  /**
   * addTask / updateTask / deleteTask follow the same pattern as the transaction helpers.
   * They call the server, show a toast, and refresh the client state.
   */
  const addTask = useCallback(
    async (task: Omit<Task, "id" | "completed" | "createdAt">) => {
      const candidates: string[] = [];
      if (API_BASE) {
        candidates.push(`${API_BASE}/tasks`);
        const fnMatch = API_BASE.match(/(\/make-server-[^\/]+)$/);
        if (fnMatch) {
          const withoutFn = API_BASE.replace(fnMatch[1], "");
          candidates.push(`${withoutFn}/tasks`);
          candidates.push(`${withoutFn}${fnMatch[1]}/tasks`);
        } else {
          candidates.push(`${API_BASE.replace(/\/functions\/v1.*$/, "/functions/v1")}/tasks`);
        }
      } else {
        toast.error("API_BASE não configurado");
        return;
      }
      for (const url of candidates) {
        try {
          console.info("addTask: tentando", url);
          const response = await fetch(url, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: AUTH_HEADER,
            },
            body: JSON.stringify(task),
          });
          if (!response.ok) {
            console.warn(`addTask: ${url} retornou status ${response.status}`);
            continue;
          }
          const data = await response.json();
          if (data.success) {
            toast.success("Tarefa adicionada!");
            await fetchTasks();
            return;
          } else {
            toast.error("Erro ao adicionar tarefa");
            console.error("Error adding task:", data.error);
            continue;
          }
        } catch (error) {
          console.warn("addTask: erro tentando", url, error);
        }
      }
      toast.error("addTask: todas as tentativas falharam");
    },
    [fetchTasks]
  );

  const updateTask = useCallback(
    async (id: string, updates: Partial<Task>) => {
      const candidates: string[] = [];
      if (API_BASE) {
        candidates.push(`${API_BASE}/tasks/${id}`);
        const fnMatch = API_BASE.match(/(\/make-server-[^\/]+)$/);
        if (fnMatch) {
          const withoutFn = API_BASE.replace(fnMatch[1], "");
          candidates.push(`${withoutFn}/tasks/${id}`);
          candidates.push(`${withoutFn}${fnMatch[1]}/tasks/${id}`);
        } else {
          candidates.push(`${API_BASE.replace(/\/functions\/v1.*$/, "/functions/v1")}/tasks/${id}`);
        }
      } else {
        toast.error("API_BASE não configurado");
        return;
      }
      for (const url of candidates) {
        try {
          console.info("updateTask: tentando", url);
          const response = await fetch(url, {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
              Authorization: AUTH_HEADER,
            },
            body: JSON.stringify(updates),
          });
          if (!response.ok) {
            console.warn(`updateTask: ${url} retornou status ${response.status}`);
            continue;
          }
          const data = await response.json();
          if (data.success) {
            toast.success("Tarefa atualizada!");
            await fetchTasks();
            return;
          } else {
            toast.error("Erro ao atualizar tarefa");
            console.error("Error updating task:", data.error);
            continue;
          }
        } catch (error) {
          console.warn("updateTask: erro tentando", url, error);
        }
      }
      toast.error("updateTask: todas as tentativas falharam");
    },
    [fetchTasks]
  );

  const deleteTask = useCallback(
    async (id: string) => {
      const candidates: string[] = [];
      if (API_BASE) {
        candidates.push(`${API_BASE}/tasks/${id}`);
        const fnMatch = API_BASE.match(/(\/make-server-[^\/]+)$/);
        if (fnMatch) {
          const withoutFn = API_BASE.replace(fnMatch[1], "");
          candidates.push(`${withoutFn}/tasks/${id}`);
          candidates.push(`${withoutFn}${fnMatch[1]}/tasks/${id}`);
        } else {
          candidates.push(`${API_BASE.replace(/\/functions\/v1.*$/, "/functions/v1")}/tasks/${id}`);
        }
      } else {
        toast.error("API_BASE não configurado");
        return;
      }
      for (const url of candidates) {
        try {
          console.info("deleteTask: tentando", url);
          const response = await fetch(url, {
            method: "DELETE",
            headers: { Authorization: AUTH_HEADER },
          });
          if (!response.ok) {
            console.warn(`deleteTask: ${url} retornou status ${response.status}`);
            continue;
          }
          const data = await response.json();
          if (data.success) {
            toast.success("Tarefa removida!");
            await fetchTasks();
            return;
          } else {
            toast.error("Erro ao remover tarefa");
            console.error("Error deleting task:", data.error);
            continue;
          }
        } catch (error) {
          console.warn("deleteTask: erro tentando", url, error);
        }
      }
      toast.error("deleteTask: todas as tentativas falharam");
    },
    [fetchTasks]
  );

  return (
    <DataContext.Provider
      value={{
        transactions,
        tasks,
        isLoading,
        fetchTransactions,
        fetchTasks,
        addTransaction,
        deleteTransaction,
        addTask,
        updateTask,
        deleteTask,
        refreshAll,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

/**
 * useData - custom hook that components use to access the DataContext
 * It throws a helpful error if used outside of the provider.
 */
export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error("useData must be used within a DataProvider");
  }
  return context;
}
