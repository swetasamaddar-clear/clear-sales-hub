import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

interface UIState {
  sidebarCollapsed: boolean;
  theme: 'light' | 'dark';
  globalSearch: {
    isOpen: boolean;
    query: string;
  };
  modals: {
    addAccount: boolean;
    addMeeting: boolean;
    editAccount: boolean;
    editMeeting: boolean;
    deleteConfirmation: boolean;
  };
  filters: {
    accounts: boolean;
    meetings: boolean;
  };
}

interface UIActions {
  toggleSidebar: () => void;
  setTheme: (theme: 'light' | 'dark') => void;
  openGlobalSearch: () => void;
  closeGlobalSearch: () => void;
  setGlobalSearchQuery: (query: string) => void;
  openModal: (modal: keyof UIState['modals']) => void;
  closeModal: (modal: keyof UIState['modals']) => void;
  toggleFilter: (filter: keyof UIState['filters']) => void;
}

export const useUIStore = create<UIState & UIActions>()(
  devtools(
    persist(
      (set) => ({
        // Initial state
        sidebarCollapsed: false,
        theme: 'light',
        globalSearch: {
          isOpen: false,
          query: '',
        },
        modals: {
          addAccount: false,
          addMeeting: false,
          editAccount: false,
          editMeeting: false,
          deleteConfirmation: false,
        },
        filters: {
          accounts: false,
          meetings: false,
        },

        // Actions
        toggleSidebar: () =>
          set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),

        setTheme: (theme) => set({ theme }),

        openGlobalSearch: () =>
          set((state) => ({
            globalSearch: { ...state.globalSearch, isOpen: true },
          })),

        closeGlobalSearch: () =>
          set((state) => ({
            globalSearch: { isOpen: false, query: '' },
          })),

        setGlobalSearchQuery: (query) =>
          set((state) => ({
            globalSearch: { ...state.globalSearch, query },
          })),

        openModal: (modal) =>
          set((state) => ({
            modals: { ...state.modals, [modal]: true },
          })),

        closeModal: (modal) =>
          set((state) => ({
            modals: { ...state.modals, [modal]: false },
          })),

        toggleFilter: (filter) =>
          set((state) => ({
            filters: { ...state.filters, [filter]: !state.filters[filter] },
          })),
      }),
      {
        name: 'ui-store',
        partialize: (state) => ({
          sidebarCollapsed: state.sidebarCollapsed,
          theme: state.theme,
        }),
      }
    ),
    { name: 'ui-store' }
  )
);
