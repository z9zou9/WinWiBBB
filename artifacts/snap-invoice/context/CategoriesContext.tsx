import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export const DEFAULT_CATEGORIES: Category[] = [
  { id: "cat_food", name: "Alimentaire", icon: "fast-food-outline", color: "#f59e0b" },
  { id: "cat_elec", name: "Électronique", icon: "phone-portrait-outline", color: "#3b82f6" },
  { id: "cat_cloth", name: "Vêtements", icon: "shirt-outline", color: "#ec4899" },
  { id: "cat_health", name: "Santé", icon: "medical-outline", color: "#10b981" },
  { id: "cat_service", name: "Services", icon: "construct-outline", color: "#8b5cf6" },
];

export const CATEGORY_ICONS = [
  "fast-food-outline",
  "restaurant-outline",
  "cafe-outline",
  "phone-portrait-outline",
  "laptop-outline",
  "tv-outline",
  "shirt-outline",
  "bag-outline",
  "medical-outline",
  "fitness-outline",
  "construct-outline",
  "hammer-outline",
  "car-outline",
  "bicycle-outline",
  "home-outline",
  "business-outline",
  "book-outline",
  "school-outline",
  "paw-outline",
  "leaf-outline",
  "diamond-outline",
  "gift-outline",
  "cube-outline",
  "layers-outline",
];

export const CATEGORY_COLORS = [
  "#f59e0b",
  "#ef4444",
  "#ec4899",
  "#8b5cf6",
  "#3b82f6",
  "#06b6d4",
  "#10b981",
  "#22c55e",
  "#f97316",
  "#6366f1",
  "#84cc16",
  "#64748b",
];

interface CategoriesContextType {
  categories: Category[];
  addCategory: (cat: Omit<Category, "id">) => Promise<void>;
  updateCategory: (id: string, cat: Partial<Omit<Category, "id">>) => Promise<void>;
  deleteCategory: (id: string) => Promise<void>;
  getCategory: (id: string) => Category | undefined;
}

const CategoriesContext = createContext<CategoriesContextType>({
  categories: DEFAULT_CATEGORIES,
  addCategory: async () => {},
  updateCategory: async () => {},
  deleteCategory: async () => {},
  getCategory: () => undefined,
});

const STORAGE_KEY = "@categories_v1";

export function CategoriesProvider({ children }: { children: React.ReactNode }) {
  const [categories, setCategories] = useState<Category[]>(DEFAULT_CATEGORIES);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((data) => {
      if (data) setCategories(JSON.parse(data));
    });
  }, []);

  const persist = async (data: Category[]) => {
    setCategories(data);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  };

  const addCategory = async (cat: Omit<Category, "id">) => {
    const newCat: Category = {
      ...cat,
      id: "cat_" + Date.now().toString() + Math.random().toString(36).substr(2, 6),
    };
    await persist([...categories, newCat]);
  };

  const updateCategory = async (id: string, cat: Partial<Omit<Category, "id">>) => {
    await persist(categories.map((c) => (c.id === id ? { ...c, ...cat } : c)));
  };

  const deleteCategory = async (id: string) => {
    await persist(categories.filter((c) => c.id !== id));
  };

  const getCategory = (id: string) => categories.find((c) => c.id === id);

  return (
    <CategoriesContext.Provider value={{ categories, addCategory, updateCategory, deleteCategory, getCategory }}>
      {children}
    </CategoriesContext.Provider>
  );
}

export function useCategories() {
  return useContext(CategoriesContext);
}
