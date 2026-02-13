import { create } from "zustand";
import type { User, UserFilters, SortConfig } from "../types";

interface UserState {
  users: User[];
  originalUsers: User[];
  countries: string[];
  isLoading: boolean;
  error: string | null;
  filters: UserFilters;
  sort: SortConfig;
  simulateFailure: boolean;

  setUsers: (users: User[]) => void;
  setFilters: (filters: Partial<UserFilters>) => void;
  setSort: (key: SortConfig["key"]) => void;
  toggleSimulateFailure: () => void;
  updateUser: (
    id: string,
    updates: Partial<Pick<User, "name" | "age">>,
  ) => Promise<void>;
  setError: (error: string | null) => void;
}

export const useUserStore = create<UserState>((set, get) => ({
  users: [],
  originalUsers: [],
  countries: [],
  isLoading: true,
  error: null,
  simulateFailure: false,
  filters: {
    search: "",
    status: "All",
    country: "All",
  },
  sort: {
    key: "id",
    direction: "desc",
  },

  setUsers: (users) => {
    const uniqueCountries = Array.from(
      new Set(users.map((u) => u.country)),
    ).sort();
    set({
      users,
      originalUsers: users,
      countries: uniqueCountries,
      isLoading: false,
    });
  },

  setFilters: (newFilters) =>
    set((state) => ({
      filters: { ...state.filters, ...newFilters },
    })),

  setError: (error) => set({ error }),

  setSort: (key) =>
    set((state) => {
      const isAsc = state.sort.key === key && state.sort.direction === "asc";
      return {
        sort: {
          key,
          direction: isAsc ? "desc" : "asc",
        },
      };
    }),

  toggleSimulateFailure: () =>
    set((state) => ({ simulateFailure: !state.simulateFailure })),

  updateUser: async (id, updates) => {
    const { users, simulateFailure } = get();
    const previousUsers = [...users];

    const updatedUsers = users.map((u) =>
      u.id === id ? { ...u, ...updates } : u,
    );
    set({ users: updatedUsers });

    try {
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          if (simulateFailure && Math.random() < 0.7) {
            reject(
              new Error("Server bilan aloqa uzildi. Ma'lumot qaytarildi."),
            );
          } else {
            resolve(true);
          }
        }, 1000);
      });

      set({
        originalUsers: updatedUsers.map((u) =>
          u.id === id ? { ...u, ...updates } : u,
        ),
      });
    } catch (err: any) {
      set({ users: previousUsers, error: err.message });
      setTimeout(() => set({ error: null }), 3000);
      throw err;
    }
  },
}));
