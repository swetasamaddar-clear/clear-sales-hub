import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import type { Prospect, ProspectStatus } from '@/types';
import { seedData } from '@/lib/seed-data';

interface ProspectsState {
  prospects: Prospect[];
  searchQuery: string;
  filters: {
    status?: ProspectStatus[];
    isHotProspect?: boolean;
    industry?: string[];
    fitScore?: { min: number; max: number };
    leadScore?: { min: number; max: number };
    location?: string[];
  };
  sortBy: 'companyName' | 'fitScore' | 'leadScore' | 'createdAt' | 'updatedAt';
  sortOrder: 'asc' | 'desc';
}

interface ProspectsActions {
  setSearchQuery: (query: string) => void;
  setFilters: (filters: Partial<ProspectsState['filters']>) => void;
  clearFilters: () => void;
  setSorting: (sortBy: ProspectsState['sortBy'], sortOrder?: 'asc' | 'desc') => void;
  getFilteredProspects: () => Prospect[];
  toggleHotProspect: (prospectId: string) => void;
  assignOwner: (prospectId: string, ownerId: string, ownerName: string, ownerEmail: string, role: 'account_owner' | 'sdr') => void;
  convertToAccount: (prospectId: string, accountId: string) => void;
  updateProspectStatus: (prospectId: string, status: ProspectStatus) => void;
  addProspect: (prospect: Prospect) => void;
  updateProspect: (prospectId: string, updates: Partial<Prospect>) => void;
  deleteProspect: (prospectId: string) => void;
}

export const useProspectsStore = create<ProspectsState & ProspectsActions>()(
  devtools(
    (set, get) => ({
      prospects: seedData.prospects,
      searchQuery: '',
      filters: {},
      sortBy: 'fitScore',
      sortOrder: 'desc',

      setSearchQuery: (query) => set({ searchQuery: query }),

      setFilters: (filters) =>
        set((state) => ({
          filters: { ...state.filters, ...filters },
        })),

      clearFilters: () => set({ filters: {}, searchQuery: '' }),

      setSorting: (sortBy, sortOrder) =>
        set((state) => ({
          sortBy,
          sortOrder: sortOrder || (state.sortBy === sortBy && state.sortOrder === 'desc' ? 'asc' : 'desc'),
        })),

      getFilteredProspects: () => {
        const { prospects, searchQuery, filters, sortBy, sortOrder } = get();
        let filtered = [...prospects];

        // Search filter
        if (searchQuery) {
          const query = searchQuery.toLowerCase();
          filtered = filtered.filter(
            (prospect) =>
              prospect.companyName.toLowerCase().includes(query) ||
              prospect.industry?.toLowerCase().includes(query) ||
              prospect.location?.toLowerCase().includes(query) ||
              prospect.tags.some((tag) => tag.toLowerCase().includes(query))
          );
        }

        // Status filter
        if (filters.status && filters.status.length > 0) {
          filtered = filtered.filter((prospect) => filters.status!.includes(prospect.status));
        }

        // Hot Prospect filter
        if (filters.isHotProspect !== undefined) {
          filtered = filtered.filter((prospect) => prospect.isHotProspect === filters.isHotProspect);
        }

        // Industry filter
        if (filters.industry && filters.industry.length > 0) {
          filtered = filtered.filter((prospect) =>
            prospect.industry ? filters.industry!.includes(prospect.industry) : false
          );
        }

        // Fit Score filter
        if (filters.fitScore) {
          filtered = filtered.filter((prospect) => {
            const score = prospect.fitScore || 0;
            return score >= filters.fitScore!.min && score <= filters.fitScore!.max;
          });
        }

        // Lead Score filter
        if (filters.leadScore) {
          filtered = filtered.filter((prospect) => {
            const score = prospect.leadScore || 0;
            return score >= filters.leadScore!.min && score <= filters.leadScore!.max;
          });
        }

        // Location filter
        if (filters.location && filters.location.length > 0) {
          filtered = filtered.filter((prospect) =>
            prospect.location ? filters.location!.some((loc) => prospect.location!.includes(loc)) : false
          );
        }

        // Sorting
        filtered.sort((a, b) => {
          let aValue: any;
          let bValue: any;

          switch (sortBy) {
            case 'companyName':
              aValue = a.companyName.toLowerCase();
              bValue = b.companyName.toLowerCase();
              break;
            case 'fitScore':
              aValue = a.fitScore || 0;
              bValue = b.fitScore || 0;
              break;
            case 'leadScore':
              aValue = a.leadScore || 0;
              bValue = b.leadScore || 0;
              break;
            case 'createdAt':
              aValue = new Date(a.createdAt).getTime();
              bValue = new Date(b.createdAt).getTime();
              break;
            case 'updatedAt':
              aValue = new Date(a.updatedAt).getTime();
              bValue = new Date(b.updatedAt).getTime();
              break;
            default:
              aValue = a.fitScore || 0;
              bValue = b.fitScore || 0;
          }

          if (sortOrder === 'asc') {
            return aValue > bValue ? 1 : aValue < bValue ? -1 : 0;
          } else {
            return aValue < bValue ? 1 : aValue > bValue ? -1 : 0;
          }
        });

        return filtered;
      },

      toggleHotProspect: (prospectId) =>
        set((state) => ({
          prospects: state.prospects.map((prospect) =>
            prospect.id === prospectId
              ? {
                  ...prospect,
                  isHotProspect: !prospect.isHotProspect,
                  markedHotAt: !prospect.isHotProspect ? new Date().toISOString() : undefined,
                  updatedAt: new Date().toISOString(),
                }
              : prospect
          ),
        })),

      assignOwner: (prospectId, ownerId, ownerName, ownerEmail, role) =>
        set((state) => ({
          prospects: state.prospects.map((prospect) =>
            prospect.id === prospectId
              ? {
                  ...prospect,
                  assignedTo: {
                    id: ownerId,
                    name: ownerName,
                    email: ownerEmail,
                    role,
                  },
                  updatedAt: new Date().toISOString(),
                }
              : prospect
          ),
        })),

      convertToAccount: (prospectId, accountId) =>
        set((state) => ({
          prospects: state.prospects.map((prospect) =>
            prospect.id === prospectId
              ? {
                  ...prospect,
                  status: 'converted' as ProspectStatus,
                  convertedToAccountAt: new Date().toISOString(),
                  convertedAccountId: accountId,
                  updatedAt: new Date().toISOString(),
                }
              : prospect
          ),
        })),

      updateProspectStatus: (prospectId, status) =>
        set((state) => ({
          prospects: state.prospects.map((prospect) =>
            prospect.id === prospectId
              ? {
                  ...prospect,
                  status,
                  updatedAt: new Date().toISOString(),
                }
              : prospect
          ),
        })),

      addProspect: (prospect) =>
        set((state) => ({
          prospects: [...state.prospects, prospect],
        })),

      updateProspect: (prospectId, updates) =>
        set((state) => ({
          prospects: state.prospects.map((prospect) =>
            prospect.id === prospectId
              ? {
                  ...prospect,
                  ...updates,
                  updatedAt: new Date().toISOString(),
                }
              : prospect
          ),
        })),

      deleteProspect: (prospectId) =>
        set((state) => ({
          prospects: state.prospects.filter((prospect) => prospect.id !== prospectId),
        })),
    }),
    { name: 'prospects-store' }
  )
);
