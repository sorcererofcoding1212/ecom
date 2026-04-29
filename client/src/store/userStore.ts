import { create } from "zustand";
import type { User } from "../types/types";

interface UserStore {
  user: User | null;
  setUser: (val: User | null) => void;
}

export const useUserStore = create<UserStore>((set) => ({
  user: null,
  setUser: (val) => {
    set({ user: val });
  },
}));