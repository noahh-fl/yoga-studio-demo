import { create } from "zustand";

type UIState = {
  mobileMenuOpen: boolean;
  toggleMenu: () => void;
};

export const useUI = create<UIState>((set) => ({
  mobileMenuOpen: false,
  toggleMenu: () => set((s) => ({ mobileMenuOpen: !s.mobileMenuOpen })),
}));

