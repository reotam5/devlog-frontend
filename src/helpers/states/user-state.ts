import type { StateCreator } from "zustand";

export type User = Record<string, unknown>;

export type UserSlice = {
  user: User | null;
  setUser: (user: User | null) => void;
};

export const createUserSlice: StateCreator<UserSlice> = (set) => ({
  user: null,
  setUser: (user) => set(() => ({ user })),
});
