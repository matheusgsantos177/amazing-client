import { create } from "zustand";

interface SearchStore {
  query: string;
  selectedCategory: string | null;
  setQuery: (query: string) => void;
  setSelectedCategory: (category: string | null) => void;
  clearSearch: () => void;
}

export const useSearchStore = create<SearchStore>((set) => ({
  query: "",
  selectedCategory: null,

  setQuery: (query) => set({ query }),

  setSelectedCategory: (category) =>
    set((state) => ({
      selectedCategory: state.selectedCategory === category ? null : category,
    })),

  clearSearch: () => set({ query: "", selectedCategory: null }),
}));
