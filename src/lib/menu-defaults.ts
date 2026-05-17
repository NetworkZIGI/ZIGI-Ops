import { categories, getModulesByCategory } from "@/lib/module-registry";

export type MenuConfig = {
  categoryOrder: string[];
  hiddenCategories: string[];
  hiddenModules: string[];
  moduleOrder: Record<string, string[]>;
  customLabels: Record<string, string>;
  categoryIcons: Record<string, string>;
  moduleIcons: Record<string, string>;
  pinned: string[];
  collapsed: string[];
  customModules: {
    id: string;
    categoryId: string;
    label: string;
    description: string;
    path: string;
  }[];
  customCategories: {
    id: string;
    label: string;
    description: string;
    icon?: string;
  }[];
  deletedBuiltInCategories: string[];
  deletedBuiltInModules: string[];
};

export const defaultMenuConfig: MenuConfig = {
  categoryOrder: categories.map((category) => category.id),
  hiddenCategories: [],
  hiddenModules: [],
  moduleOrder: Object.fromEntries(
    categories.map((category) => [
      category.id,
      getModulesByCategory(category.id).map((module) => module.id),
    ]),
  ),
  customLabels: {},
  categoryIcons: {},
  moduleIcons: {},
  pinned: ["dashboard.overview", "alerts.active", "monitoring.topology"],
  collapsed: [],
  customModules: [],
  customCategories: [],
  deletedBuiltInCategories: [],
  deletedBuiltInModules: [],
};
