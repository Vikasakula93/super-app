import { create } from "zustand";

const useStore = create((set) => ({
  user: {},
  categories: [],

  setUser: (userData) =>
    set({
      user: userData,
    }),

  setCategories: (categoriesData) =>
    set({
      categories: categoriesData,
    }),
}));

export default useStore;