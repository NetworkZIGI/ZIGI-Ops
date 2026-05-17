import { Bot, FolderPlus } from "lucide-react";
import { categories, modules, type NetOpsCategory, type NetOpsModule } from "@/lib/module-registry";
import { resolveIcon } from "@/lib/icon-registry";

export type CustomMenuModule = {
  id: string;
  categoryId: string;
  label: string;
  description: string;
  path: string;
};

export type CustomMenuCategory = {
  id: string;
  label: string;
  description: string;
  icon?: string;
};

export function getRuntimeCategories(
  customCategories: CustomMenuCategory[] = [],
  deletedBuiltInCategories: string[] = [],
  categoryIcons: Record<string, string> = {},
): NetOpsCategory[] {
  const builtIns = categories
    .filter((item) => !deletedBuiltInCategories.includes(item.id))
    .map((item) => ({
      ...item,
      icon: resolveIcon(categoryIcons[item.id], item.icon),
    }));
  const customAsCategories: NetOpsCategory[] = customCategories.map((item) => ({
    ...item,
    icon: resolveIcon(categoryIcons[item.id] ?? item.icon, FolderPlus),
  }));
  return [...builtIns, ...customAsCategories];
}

export function getRuntimeModules(
  customModules: CustomMenuModule[] = [],
  deletedBuiltInModules: string[] = [],
  runtimeCategories: NetOpsCategory[] = categories,
  moduleIcons: Record<string, string> = {},
): NetOpsModule[] {
  const categoryIds = new Set(runtimeCategories.map((item) => item.id));
  const builtInModules = modules
    .filter((item) => !deletedBuiltInModules.includes(item.id))
    .map((item) => ({
      ...item,
      icon: resolveIcon(moduleIcons[item.id], item.icon),
    }));
  const customAsModules: NetOpsModule[] = customModules.map((item) => ({
    ...item,
    icon: resolveIcon(moduleIcons[item.id], Bot),
    capabilities: ["configure"],
  }));
  return [...builtInModules, ...customAsModules].filter((item) => categoryIds.has(item.categoryId));
}
