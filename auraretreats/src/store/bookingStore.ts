import { create } from 'zustand';

export type BookingRecord = {
  id: string;
  user_id: string | null;
  email: string | null;
  full_name: string | null;
  item_type: 'room' | 'restaurant' | 'treatment' | 'experience';
  item_id: string;
  item_name: string;
  start_date: string | null;
  end_date: string | null;
  time_slot: string | null;
  guests: number;
  total: number;
  status: string;
  created_at: string | null;
};

export type BookingState = {
  bookings: BookingRecord[];
  loading: boolean;
  error: string | null;
  loadBookings: () => Promise<void>;
  addBookingLocal: (booking: BookingRecord) => void;
  isRoomDateBlocked: (roomId: string, date: Date) => boolean;
  hasRoomRangeConflict: (roomId: string, startDate: Date, endDate: Date) => boolean;
  getBookedTreatmentTimeSlots: (treatmentId: string, date: Date) => string[];
};

export const useBookingStore = create<BookingState>((set, get) => ({
  bookings: [],
  loading: false,
  error: null,

  loadBookings: async () => {
    // Bookings are kept in local state only — nothing to fetch.
    set({ loading: false, error: null });
  },

  addBookingLocal: (booking) =>
    set((state) => ({ bookings: [booking, ...state.bookings] })),

  isRoomDateBlocked: (roomId, date) => {
    const targetDate = date.toISOString().slice(0, 10);
    return get().bookings.some((booking) => {
      if (
        booking.item_type !== 'room' ||
        booking.item_id !== roomId ||
        !booking.start_date ||
        !booking.end_date
      )
        return false;
      const start = booking.start_date.slice(0, 10);
      const end = booking.end_date.slice(0, 10);
      return targetDate >= start && targetDate < end;
    });
  },

  hasRoomRangeConflict: (roomId, startDate, endDate) => {
    const rangeStart = startDate.toISOString().slice(0, 10);
    const rangeEnd = endDate.toISOString().slice(0, 10);
    return get().bookings.some((booking) => {
      if (
        booking.item_type !== 'room' ||
        booking.item_id !== roomId ||
        !booking.start_date ||
        !booking.end_date
      )
        return false;
      const bookingStart = booking.start_date.slice(0, 10);
      const bookingEnd = booking.end_date.slice(0, 10);
      return rangeStart < bookingEnd && rangeEnd > bookingStart;
    });
  },

  getBookedTreatmentTimeSlots: (treatmentId, date) => {
    const dayKey = date.toISOString().slice(0, 10);
    return get()
      .bookings.filter(
        (booking) =>
          booking.item_type === 'treatment' &&
          booking.item_id === treatmentId &&
          booking.start_date?.slice(0, 10) === dayKey &&
          booking.time_slot
      )
      .map((booking) => booking.time_slot as string);
  },
}));
