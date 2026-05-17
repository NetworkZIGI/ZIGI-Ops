"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { arrayMove } from "@dnd-kit/sortable";
import { categories, modules } from "@/lib/module-registry";
import { defaultMenuConfig, type MenuConfig } from "@/lib/menu-defaults";
import type { CustomMenuCategory, CustomMenuModule } from "@/lib/runtime-modules";

type MenuStore = MenuConfig & {
  isHydrated: boolean;
  setCategoryVisibility: (categoryId: string, visible: boolean) => void;
  setModuleVisibility: (moduleId: string, visible: boolean) => void;
  toggleCategoryVisibility: (categoryId: string) => void;
  toggleModuleVisibility: (moduleId: string) => void;
  toggleCollapsed: (categoryId: string) => void;
  togglePinned: (moduleId: string) => void;
  setCustomLabel: (moduleId: string, label: string) => void;
  setCategoryIcon: (categoryId: string, iconName: string) => void;
  setModuleIcon: (moduleId: string, iconName: string) => void;
  moveCategory: (activeId: string, overId: string) => void;
  moveModule: (categoryId: string, activeId: string, overId: string) => void;
  addCustomCategory: (input: Omit<CustomMenuCategory, "id">) => string;
  updateCustomModule: (moduleId: string, patch: Partial<Omit<CustomMenuModule, "id" | "categoryId">>) => void;
  deleteCategory: (categoryId: string) => void;
  restoreBuiltInCategory: (categoryId: string) => void;
  addCustomModule: (module: Omit<CustomMenuModule, "id">) => string;
  deleteModule: (moduleId: string) => void;
  restoreBuiltInModule: (moduleId: string) => void;
  hasUnsavedChanges: boolean;
  saveChanges: () => void;
  discardChanges: () => void;
  savedSnapshot: MenuConfig;
  setHydrated: (value: boolean) => void;
  resetMenu: () => void;
};

export const useMenuStore = create<MenuStore>()(
  persist(
    (set) => ({
      ...defaultMenuConfig,
      isHydrated: true,
      hasUnsavedChanges: false,
      savedSnapshot: { ...defaultMenuConfig },
      setHydrated: (value) => set(() => ({ isHydrated: value })),
      setCategoryVisibility: (categoryId, visible) =>
        set((state) => ({
          hiddenCategories: setVisibility(state.hiddenCategories, categoryId, visible),
          hasUnsavedChanges: true,
        })),
      setModuleVisibility: (moduleId, visible) =>
        set((state) => ({
          hiddenModules: setVisibility(state.hiddenModules, moduleId, visible),
          hasUnsavedChanges: true,
        })),
      toggleCategoryVisibility: (categoryId) =>
        set((state) => ({
          hiddenCategories: toggleInArray(state.hiddenCategories, categoryId),
          hasUnsavedChanges: true,
        })),
      toggleModuleVisibility: (moduleId) =>
        set((state) => ({
          hiddenModules: toggleInArray(state.hiddenModules, moduleId),
          hasUnsavedChanges: true,
        })),
      toggleCollapsed: (categoryId) =>
        set((state) => ({
          collapsed: toggleInArray(state.collapsed, categoryId),
          hasUnsavedChanges: true,
        })),
      togglePinned: (moduleId) =>
        set((state) => ({
          pinned: toggleInArray(state.pinned, moduleId),
          hasUnsavedChanges: true,
        })),
      setCustomLabel: (moduleId, label) =>
        set((state) => {
          const nextLabels = { ...state.customLabels };
          if (label.trim()) {
            nextLabels[moduleId] = label.trim();
          } else {
            delete nextLabels[moduleId];
          }
          return { customLabels: nextLabels, hasUnsavedChanges: true };
        }),
      setCategoryIcon: (categoryId, iconName) =>
        set((state) => ({
          categoryIcons: setOrDelete(state.categoryIcons, categoryId, iconName),
          hasUnsavedChanges: true,
        })),
      setModuleIcon: (moduleId, iconName) =>
        set((state) => ({
          moduleIcons: setOrDelete(state.moduleIcons, moduleId, iconName),
          hasUnsavedChanges: true,
        })),
      moveCategory: (activeId, overId) =>
        set((state) => {
          const oldIndex = state.categoryOrder.indexOf(activeId);
          const newIndex = state.categoryOrder.indexOf(overId);
          if (oldIndex < 0 || newIndex < 0) return {};
          return { categoryOrder: arrayMove(state.categoryOrder, oldIndex, newIndex), hasUnsavedChanges: true };
        }),
      moveModule: (categoryId, activeId, overId) =>
        set((state) => {
          const current = state.moduleOrder[categoryId] ?? [];
          const oldIndex = current.indexOf(activeId);
          const newIndex = current.indexOf(overId);
          if (oldIndex < 0 || newIndex < 0) return {};
          return {
            moduleOrder: {
              ...state.moduleOrder,
              [categoryId]: arrayMove(current, oldIndex, newIndex),
            },
            hasUnsavedChanges: true,
          };
        }),
      addCustomCategory: (input) => {
        const id = createCustomCategoryId(input.label);
        set((state) => ({
          customCategories: [...state.customCategories, { id, ...input }],
          categoryOrder: [...state.categoryOrder, id],
          moduleOrder: {
            ...state.moduleOrder,
            [id]: state.moduleOrder[id] ?? [],
          },
          hasUnsavedChanges: true,
        }));
        return id;
      },
      updateCustomModule: (moduleId, patch) =>
        set((state) => ({
          customModules: state.customModules.map((item) =>
            item.id === moduleId
              ? {
                  ...item,
                  ...patch,
                  path: patch.path ? normalizePath(patch.path) : item.path,
                  label: patch.label?.trim() || item.label,
                  description: patch.description?.trim() || item.description,
                }
              : item,
          ),
          hasUnsavedChanges: true,
        })),
      deleteCategory: (categoryId) =>
        set((state) => {
          if (categoryId === "settings") return {};
          const isCustom = state.customCategories.some((item) => item.id === categoryId);
          const modulesInCategory = Object.entries(state.moduleOrder)
            .filter(([key]) => key === categoryId)
            .flatMap(([, ids]) => ids);
          const builtInsInCategory = modules
            .filter((item) => item.categoryId === categoryId)
            .map((item) => item.id);
          const idsToRemove = [...new Set([...modulesInCategory, ...builtInsInCategory])];
          const nextDeletedBuiltInCategories = isCustom
            ? state.deletedBuiltInCategories
            : toggleToContained(state.deletedBuiltInCategories, categoryId);

          return {
            customCategories: state.customCategories.filter((item) => item.id !== categoryId),
            categoryOrder: state.categoryOrder.filter((id) => id !== categoryId),
            hiddenCategories: state.hiddenCategories.filter((id) => id !== categoryId),
            collapsed: state.collapsed.filter((id) => id !== categoryId),
            moduleOrder: omitCategoryFromOrder(state.moduleOrder, categoryId),
            customModules: state.customModules.filter((item) => item.categoryId !== categoryId),
            deletedBuiltInCategories: nextDeletedBuiltInCategories,
            deletedBuiltInModules: [
              ...new Set([
                ...state.deletedBuiltInModules,
                ...(!isCustom ? builtInsInCategory : []),
              ]),
            ],
            pinned: state.pinned.filter((id) => !idsToRemove.includes(id)),
            hiddenModules: state.hiddenModules.filter((id) => !idsToRemove.includes(id)),
            customLabels: Object.fromEntries(
              Object.entries(state.customLabels).filter(([key]) => !idsToRemove.includes(key)),
            ),
            moduleIcons: Object.fromEntries(
              Object.entries(state.moduleIcons).filter(([key]) => !idsToRemove.includes(key)),
            ),
            categoryIcons: omitKey(state.categoryIcons, categoryId),
            hasUnsavedChanges: true,
          };
        }),
      restoreBuiltInCategory: (categoryId) =>
        set((state) => {
          const target = categories.find((item) => item.id === categoryId);
          if (!target) return {};
          const builtInIds = modules
            .filter((item) => item.categoryId === categoryId)
            .map((item) => item.id);
          const restoredModuleOrder = state.moduleOrder[categoryId] ?? builtInIds;
          return {
            deletedBuiltInCategories: state.deletedBuiltInCategories.filter((id) => id !== categoryId),
            categoryOrder: state.categoryOrder.includes(categoryId)
              ? state.categoryOrder
              : [...state.categoryOrder, categoryId],
            moduleOrder: {
              ...state.moduleOrder,
              [categoryId]: restoredModuleOrder,
            },
            deletedBuiltInModules: state.deletedBuiltInModules.filter((id) => !builtInIds.includes(id)),
            hasUnsavedChanges: true,
          };
        }),
      addCustomModule: (moduleInput) => {
        const id = createCustomId(moduleInput.label);
        set((state) => {
          const normalizedPath = normalizePath(moduleInput.path);
          const created: CustomMenuModule = { ...moduleInput, path: normalizedPath, id };
          const currentModules = state.moduleOrder[moduleInput.categoryId] ?? [];
          return {
            customModules: [...state.customModules, created],
            moduleOrder: {
              ...state.moduleOrder,
              [moduleInput.categoryId]: [...currentModules, id],
            },
            hasUnsavedChanges: true,
          };
        });
        return id;
      },
      deleteModule: (moduleId) =>
        set((state) => {
          const isCustom = state.customModules.some((item) => item.id === moduleId);
          const nextCustomModules = state.customModules.filter((item) => item.id !== moduleId);
          const nextDeletedBuiltIns = isCustom
            ? state.deletedBuiltInModules
            : toggleToContained(state.deletedBuiltInModules, moduleId);

          return {
            customModules: nextCustomModules,
            deletedBuiltInModules: nextDeletedBuiltIns,
            hiddenModules: state.hiddenModules.filter((id) => id !== moduleId),
            pinned: state.pinned.filter((id) => id !== moduleId),
            customLabels: omitKey(state.customLabels, moduleId),
            moduleIcons: omitKey(state.moduleIcons, moduleId),
            moduleOrder: Object.fromEntries(
              Object.entries(state.moduleOrder).map(([categoryId, ids]) => [
                categoryId,
                ids.filter((id) => id !== moduleId),
              ]),
            ),
            hasUnsavedChanges: true,
          };
        }),
      restoreBuiltInModule: (moduleId) =>
        set((state) => {
          const target = modules.find((item) => item.id === moduleId);
          if (!target) return {};
          const current = state.moduleOrder[target.categoryId] ?? [];
          return {
            deletedBuiltInModules: state.deletedBuiltInModules.filter((id) => id !== moduleId),
            moduleOrder: {
              ...state.moduleOrder,
              [target.categoryId]: current.includes(moduleId) ? current : [...current, moduleId],
            },
            hasUnsavedChanges: true,
          };
        }),
      saveChanges: () =>
        set((state) => ({
          savedSnapshot: cloneConfig(selectConfig(state)),
          hasUnsavedChanges: false,
        })),
      discardChanges: () =>
        set((state) => ({
          ...cloneConfig(state.savedSnapshot),
          hasUnsavedChanges: false,
        })),
      resetMenu: () => ({ ...defaultMenuConfig, hasUnsavedChanges: true }),
    }),
    {
      name: "zigi-netops-menu",
      version: 3,
      migrate: (persistedState) => {
        const source = (persistedState ?? {}) as Partial<MenuStore>;
        const merged: MenuStore = {
          ...(defaultMenuConfig as MenuStore),
          ...source,
          categoryOrder: Array.isArray(source.categoryOrder)
            ? source.categoryOrder
            : defaultMenuConfig.categoryOrder,
          hiddenCategories: Array.isArray(source.hiddenCategories) ? source.hiddenCategories : [],
          hiddenModules: Array.isArray(source.hiddenModules) ? source.hiddenModules : [],
          moduleOrder: source.moduleOrder && typeof source.moduleOrder === "object" ? source.moduleOrder : defaultMenuConfig.moduleOrder,
          customLabels: source.customLabels && typeof source.customLabels === "object" ? source.customLabels : {},
          categoryIcons: source.categoryIcons && typeof source.categoryIcons === "object" ? source.categoryIcons : {},
          moduleIcons: source.moduleIcons && typeof source.moduleIcons === "object" ? source.moduleIcons : {},
          pinned: Array.isArray(source.pinned) ? source.pinned : [],
          collapsed: Array.isArray(source.collapsed) ? source.collapsed : [],
          customModules: Array.isArray(source.customModules) ? source.customModules : [],
          customCategories: Array.isArray(source.customCategories) ? source.customCategories : [],
          deletedBuiltInCategories: Array.isArray(source.deletedBuiltInCategories)
            ? source.deletedBuiltInCategories
            : [],
          deletedBuiltInModules: Array.isArray(source.deletedBuiltInModules)
            ? source.deletedBuiltInModules
            : [],
          savedSnapshot:
            source.savedSnapshot && typeof source.savedSnapshot === "object"
              ? (source.savedSnapshot as MenuConfig)
              : cloneConfig(defaultMenuConfig),
          hasUnsavedChanges: Boolean(source.hasUnsavedChanges),
          isHydrated: false,
        };
        return merged;
      },
      merge: (persisted, current) => {
        const typed = persisted as Partial<MenuStore> | undefined;
        const base = { ...current };
        if (!typed) return base;
        const merged = {
          ...base,
          ...typed,
        };
        if (!merged.savedSnapshot) {
          merged.savedSnapshot = cloneConfig(selectConfig(merged));
        }
        if (typeof merged.hasUnsavedChanges !== "boolean") {
          merged.hasUnsavedChanges = false;
        }
        merged.isHydrated = true;
        return merged;
      },
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
    },
  ),
);

function toggleInArray(values: string[], value: string) {
  return values.includes(value) ? values.filter((item) => item !== value) : [...values, value];
}

function setVisibility(hiddenValues: string[], id: string, visible: boolean) {
  return visible ? hiddenValues.filter((item) => item !== id) : toggleToContained(hiddenValues, id);
}

function toggleToContained(values: string[], value: string) {
  return values.includes(value) ? values : [...values, value];
}

function createCustomId(label: string) {
  const slug = label
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9가-힣]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
  return `custom.${slug || "menu"}.${Date.now()}`;
}

function normalizePath(path: string) {
  const trimmed = path.trim();
  if (!trimmed) return `/custom/${Date.now()}`;
  return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
}

function omitKey(source: Record<string, string>, key: string) {
  const next = { ...source };
  delete next[key];
  return next;
}

function setOrDelete(source: Record<string, string>, key: string, value: string) {
  const next = { ...source };
  if (value) next[key] = value;
  else delete next[key];
  return next;
}

function omitCategoryFromOrder(order: Record<string, string[]>, categoryId: string) {
  const next = { ...order };
  delete next[categoryId];
  return next;
}

function createCustomCategoryId(label: string) {
  const slug = label
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9가-힣]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 32);
  return `custom.category.${slug || "group"}.${Date.now()}`;
}

function selectConfig(state: MenuStore): MenuConfig {
  return {
    categoryOrder: state.categoryOrder,
    hiddenCategories: state.hiddenCategories,
    hiddenModules: state.hiddenModules,
    moduleOrder: state.moduleOrder,
    customLabels: state.customLabels,
    categoryIcons: state.categoryIcons,
    moduleIcons: state.moduleIcons,
    pinned: state.pinned,
    collapsed: state.collapsed,
    customModules: state.customModules,
    customCategories: state.customCategories,
    deletedBuiltInCategories: state.deletedBuiltInCategories,
    deletedBuiltInModules: state.deletedBuiltInModules,
  };
}

function cloneConfig(config: MenuConfig): MenuConfig {
  return JSON.parse(JSON.stringify(config));
}
