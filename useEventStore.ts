import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import api from '../lib/axios';

// Default college events that always display on the calendar
const DEFAULT_EVENTS = [
  { _id: 'd1', title: '🎓 Orientation Day', startDate: '2026-04-01T09:00:00', category: 'Cultural', location: 'Main Auditorium' },
  { _id: 'd2', title: '💻 AI/ML Workshop', startDate: '2026-04-03T10:00:00', category: 'Technical', location: 'Lab 402' },
  { _id: 'd3', title: '🏆 Sports Meet Opening', startDate: '2026-04-07T08:00:00', category: 'Sports', location: 'College Ground' },
  { _id: 'd4', title: '🎨 Cultural Fest', startDate: '2026-04-10T17:00:00', category: 'Cultural', location: 'Open Theater' },
  { _id: 'd5', title: '📡 Tech Symposium', startDate: '2026-04-13T10:00:00', category: 'Technical', location: 'Seminar Hall' },
  { _id: 'd6', title: '🤖 Hackathon: CodeBurst', startDate: '2026-04-15T09:00:00', category: 'Technical', location: 'CS Block' },
  { _id: 'd7', title: '⚽ Inter-College Football', startDate: '2026-04-18T08:30:00', category: 'Sports', location: 'Stadium' },
  { _id: 'd8', title: '🎭 Drama Night', startDate: '2026-04-20T18:00:00', category: 'Cultural', location: 'Open Theater' },
  { _id: 'd9', title: '🔬 Science Expo', startDate: '2026-04-22T10:00:00', category: 'Technical', location: 'Exhibition Hall' },
  { _id: 'd10', title: '🎤 Debate Competition', startDate: '2026-04-24T14:00:00', category: 'Cultural', location: 'Conference Room' },
  { _id: 'd11', title: '🏃 Marathon Run', startDate: '2026-04-27T06:00:00', category: 'Sports', location: 'Campus Track' },
  { _id: 'd12', title: '🎉 Annual Day Celebration', startDate: '2026-04-30T16:00:00', category: 'Cultural', location: 'Main Auditorium' },
];

interface EventStore {
  events: any[];
  isLoading: boolean;
  error: string | null;
  
  fetchEvents: () => Promise<void>;
  createEvent: (eventData: any) => Promise<void>;
}

export const useEventStore = create<EventStore>()(
  devtools(
    (set) => ({
      events: DEFAULT_EVENTS,
      isLoading: false,
      error: null,

      fetchEvents: async () => {
        set({ isLoading: true, error: null });
        try {
          const res = await api.get('/events');
          const serverEvents = res.data;
          // Merge server events with defaults (server takes priority)
          set({ events: serverEvents.length > 0 ? serverEvents : DEFAULT_EVENTS, isLoading: false });
        } catch (error: any) {
          // On failure, keep default events visible
          set({ events: DEFAULT_EVENTS, error: null, isLoading: false });
        }
      },

      createEvent: async (eventData) => {
        set({ isLoading: true, error: null });
        try {
          await api.post('/events', eventData);
          set({ isLoading: false });
        } catch (error: any) {
          set({ error: error.response?.data?.message || 'Failed to create event', isLoading: false });
          throw error;
        }
      }
    }),
    { name: 'event-store' }
  )
);
