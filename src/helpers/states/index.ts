import { create } from "zustand";
import type { UserSlice } from "./user-state";
import { createUserSlice } from "./user-state";

export const useBoundStore = create<UserSlice>((set, get, api) => ({
  ...createUserSlice(set, get, api),
}));
