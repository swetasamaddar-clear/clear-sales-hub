import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import type { Meeting } from '@/types';
import { seedMeetings } from '@/lib/seed-data';

interface MeetingsState {
  meetings: Meeting[];
  selectedMeeting: Meeting | null;
  searchQuery: string;
  filters: {
    status?: string[];
    type?: string[];
    dateRange?: { start: Date; end: Date };
  };
  sortBy: 'date' | 'title' | 'status';
  sortOrder: 'asc' | 'desc';
}

interface MeetingsActions {
  setMeetings: (meetings: Meeting[]) => void;
  addMeeting: (meeting: Meeting) => void;
  updateMeeting: (id: string, updates: Partial<Meeting>) => void;
  deleteMeeting: (id: string) => void;
  selectMeeting: (meeting: Meeting | null) => void;
  setSearchQuery: (query: string) => void;
  setFilters: (filters: Partial<MeetingsState['filters']>) => void;
  setSorting: (sortBy: MeetingsState['sortBy'], sortOrder: MeetingsState['sortOrder']) => void;
  getFilteredMeetings: () => Meeting[];
}

export const useMeetingsStore = create<MeetingsState & MeetingsActions>()(
  devtools(
    (set, get) => ({
      // Initial state
      meetings: seedMeetings,
      selectedMeeting: null,
      searchQuery: '',
      filters: {},
      sortBy: 'date',
      sortOrder: 'desc',

      // Actions
      setMeetings: (meetings) => set({ meetings }),

      addMeeting: (meeting) =>
        set((state) => ({
          meetings: [...state.meetings, meeting],
        })),

      updateMeeting: (id, updates) =>
        set((state) => ({
          meetings: state.meetings.map((meeting) =>
            meeting.id === id ? { ...meeting, ...updates } : meeting
          ),
        })),

      deleteMeeting: (id) =>
        set((state) => ({
          meetings: state.meetings.filter((meeting) => meeting.id !== id),
        })),

      selectMeeting: (meeting) => set({ selectedMeeting: meeting }),

      setSearchQuery: (query) => set({ searchQuery: query }),

      setFilters: (filters) =>
        set((state) => ({
          filters: { ...state.filters, ...filters },
        })),

      setSorting: (sortBy, sortOrder) => set({ sortBy, sortOrder }),

      getFilteredMeetings: () => {
        const { meetings, searchQuery, filters, sortBy, sortOrder } = get();

        let filtered = [...meetings];

        // Apply search
        if (searchQuery) {
          const query = searchQuery.toLowerCase();
          filtered = filtered.filter(
            (meeting) =>
              meeting.title.toLowerCase().includes(query) ||
              meeting.accountId.toLowerCase().includes(query)
          );
        }

        // Apply status filter
        if (filters.status && filters.status.length > 0) {
          filtered = filtered.filter((meeting) =>
            filters.status!.includes(meeting.status)
          );
        }

        // Apply type filter
        if (filters.type && filters.type.length > 0) {
          filtered = filtered.filter((meeting) =>
            filters.type!.includes(meeting.type)
          );
        }

        // Apply date range filter
        if (filters.dateRange) {
          filtered = filtered.filter((meeting) => {
            const meetingDate = new Date(meeting.scheduledAt);
            return (
              meetingDate >= filters.dateRange!.start &&
              meetingDate <= filters.dateRange!.end
            );
          });
        }

        // Apply sorting
        filtered.sort((a, b) => {
          let comparison = 0;

          switch (sortBy) {
            case 'date':
              comparison = new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime();
              break;
            case 'title':
              comparison = a.title.localeCompare(b.title);
              break;
            case 'status':
              comparison = a.status.localeCompare(b.status);
              break;
          }

          return sortOrder === 'asc' ? comparison : -comparison;
        });

        return filtered;
      },
    }),
    { name: 'meetings-store' }
  )
);
