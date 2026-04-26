import { create } from 'zustand';

export const useAdminHeaderStore = create<{
  title: string | null;
  subtitle: string | null;
  setTitle: (t: string | null, s: string | null) => void;
}>((set) => ({
  title: null,
  subtitle: null,
  setTitle: (title, subtitle) => set({ title, subtitle })
}));
