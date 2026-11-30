import { create } from 'zustand';

export type AuthState = {
  user: { id: string; email: string; user_metadata: { full_name?: string } } | null;
  session: { user: AuthState['user'] } | null;
  loading: boolean;
  error: string | null;
  initialized: boolean;
  initializeAuth: () => void;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, fullName: string) => Promise<void>;
  signOut: () => Promise<void>;
  updateProfile: (updates: { full_name?: string }) => Promise<void>;
};

// In-memory user store (no persistence, no network)
const localUsers: Record<string, { password: string; fullName: string }> = {};

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  session: null,
  loading: false,
  error: null,
  initialized: false,

  initializeAuth: () => {
    if (get().initialized) return;
    set({ loading: false, initialized: true });
  },

  signIn: async (email, password) => {
    set({ loading: true, error: null });
    const record = localUsers[email];
    if (!record || record.password !== password) {
      set({ loading: false, error: 'Invalid email or password.' });
      throw new Error('Invalid email or password.');
    }
    const user = {
      id: email,
      email,
      user_metadata: { full_name: record.fullName },
    };
    set({ user, session: { user }, loading: false, error: null });
  },

  signUp: async (email, password, fullName) => {
    set({ loading: true, error: null });
    if (localUsers[email]) {
      set({ loading: false, error: 'An account with this email already exists.' });
      throw new Error('An account with this email already exists.');
    }
    localUsers[email] = { password, fullName };
    const user = {
      id: email,
      email,
      user_metadata: { full_name: fullName },
    };
    set({ user, session: { user }, loading: false, error: null });
  },

  signOut: async () => {
    set({ loading: true, error: null });
    set({ user: null, session: null, loading: false, error: null });
  },

  updateProfile: async (updates) => {
    set({ loading: true, error: null });
    const current = get().user;
    if (!current) {
      set({ loading: false, error: 'Not signed in.' });
      throw new Error('Not signed in.');
    }
    const updatedUser = {
      ...current,
      user_metadata: { ...current.user_metadata, ...updates },
    };
    if (updates.full_name && localUsers[current.email]) {
      localUsers[current.email].fullName = updates.full_name;
    }
    set({ user: updatedUser, session: { user: updatedUser }, loading: false });
  },
}));
