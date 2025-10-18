import { create } from "zustand";
import type { AuthStore } from "../types";

export const useAuth = create<AuthStore>((set) => ({
  currentState: "step1",
  token: "",

  toStep1: () => set({ currentState: "step1" }),
  toStep2: (token: string) => set({ currentState: "step2", token }),
  toStep3: (token: string) => set({ currentState: "step3", token }),
}));
