import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import type { Account } from '@/types';
import { seedAccounts } from '@/lib/seed-data';

interface AccountsState {
  accounts: Account[];
  selectedAccount: Account | null;
  searchQuery: string;
  filters: {
    healthScore?: { min: number; max: number };
    risk?: string[];
    industry?: string[];
  };
  sortBy: 'name' | 'health' | 'updatedAt';
  sortOrder: 'asc' | 'desc';
}

interface AccountsActions {
  setAccounts: (accounts: Account[]) => void;
  addAccount: (account: Account) => void;
  updateAccount: (id: string, updates: Partial<Account>) => void;
  deleteAccount: (id: string) => void;
  selectAccount: (account: Account | null) => void;
  setSearchQuery: (query: string) => void;
  setFilters: (filters: Partial<AccountsState['filters']>) => void;
  setSorting: (sortBy: AccountsState['sortBy'], sortOrder: AccountsState['sortOrder']) => void;
  getFilteredAccounts: () => Account[];
}

export const useAccountsStore = create<AccountsState & AccountsActions>()(
  devtools(
    (set, get) => ({
      // Initial state
      accounts: seedAccounts,
      selectedAccount: null,
      searchQuery: '',
      filters: {},
      sortBy: 'updatedAt',
      sortOrder: 'desc',

      // Actions
      setAccounts: (accounts) => set({ accounts }),

      addAccount: (account) =>
        set((state) => ({
          accounts: [...state.accounts, account],
        })),

      updateAccount: (id, updates) =>
        set((state) => ({
          accounts: state.accounts.map((acc) =>
            acc.id === id ? { ...acc, ...updates } : acc
          ),
        })),

      deleteAccount: (id) =>
        set((state) => ({
          accounts: state.accounts.filter((acc) => acc.id !== id),
        })),

      selectAccount: (account) => set({ selectedAccount: account }),

      setSearchQuery: (query) => set({ searchQuery: query }),

      setFilters: (filters) =>
        set((state) => ({
          filters: { ...state.filters, ...filters },
        })),

      setSorting: (sortBy, sortOrder) => set({ sortBy, sortOrder }),

      getFilteredAccounts: () => {
        const { accounts, searchQuery, filters, sortBy, sortOrder } = get();

        let filtered = [...accounts];

        // Apply search
        if (searchQuery) {
          const query = searchQuery.toLowerCase();
          filtered = filtered.filter(
            (acc) =>
              acc.companyName.toLowerCase().includes(query) ||
              acc.industry?.toLowerCase().includes(query)
          );
        }

        // Apply health score filter
        if (filters.healthScore) {
          filtered = filtered.filter(
            (acc) =>
              acc.healthScore >= filters.healthScore!.min &&
              acc.healthScore <= filters.healthScore!.max
          );
        }

        // Apply risk filter
        if (filters.risk && filters.risk.length > 0) {
          filtered = filtered.filter((acc) => {
            const risk = acc.healthScore >= 80 ? 'low'
              : acc.healthScore >= 60 ? 'medium'
              : acc.healthScore >= 40 ? 'high'
              : 'critical';
            return filters.risk!.includes(risk);
          });
        }

        // Apply industry filter
        if (filters.industry && filters.industry.length > 0) {
          filtered = filtered.filter((acc) =>
            filters.industry!.includes(acc.industry || '')
          );
        }

        // Apply sorting
        filtered.sort((a, b) => {
          let comparison = 0;

          switch (sortBy) {
            case 'name':
              comparison = a.companyName.localeCompare(b.companyName);
              break;
            case 'health':
              comparison = a.healthScore - b.healthScore;
              break;
            case 'updatedAt':
              comparison = new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime();
              break;
          }

          return sortOrder === 'asc' ? comparison : -comparison;
        });

        return filtered;
      },
    }),
    { name: 'accounts-store' }
  )
);
