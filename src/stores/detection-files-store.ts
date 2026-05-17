"use client";

import { create } from "zustand";

export type FileCategory = {
  id: string;
  name: string;
};

export type ManagedFile = {
  id: string;
  file: File;
  categoryId: string;
  description: string;
  uploadedAt: string;
};

type DetectionFilesStore = {
  categories: FileCategory[];
  files: ManagedFile[];
  addFiles: (items: ManagedFile[]) => void;
  deleteFile: (fileId: string) => void;
  setFileDescription: (fileId: string, description: string) => void;
  setFileCategory: (fileId: string, categoryId: string) => void;
  addCategory: (name: string) => string | null;
  renameCategory: (categoryId: string, name: string) => void;
  deleteCategory: (categoryId: string) => { ok: boolean; reason?: string };
};

const initialCategories: FileCategory[] = [
  { id: "pcap", name: "패킷분석 (pcap)" },
  { id: "syslog", name: "로그 (syslog)" },
];

export const useDetectionFilesStore = create<DetectionFilesStore>()((set, get) => ({
  categories: initialCategories,
  files: [],
  addFiles: (items) => set((state) => ({ files: [...items, ...state.files] })),
  deleteFile: (fileId) => set((state) => ({ files: state.files.filter((item) => item.id !== fileId) })),
  setFileDescription: (fileId, description) =>
    set((state) => ({
      files: state.files.map((item) => (item.id === fileId ? { ...item, description } : item)),
    })),
  setFileCategory: (fileId, categoryId) =>
    set((state) => ({
      files: state.files.map((item) => (item.id === fileId ? { ...item, categoryId } : item)),
    })),
  addCategory: (name) => {
    const trimmed = name.trim();
    if (!trimmed) return null;
    if (get().categories.some((item) => item.name.toLowerCase() === trimmed.toLowerCase())) return null;
    const id = `cat-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    set((state) => ({ categories: [...state.categories, { id, name: trimmed }] }));
    return id;
  },
  renameCategory: (categoryId, name) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    set((state) => ({
      categories: state.categories.map((item) =>
        item.id === categoryId ? { ...item, name: trimmed } : item,
      ),
    }));
  },
  deleteCategory: (categoryId) => {
    const { files, categories } = get();
    if (files.some((item) => item.categoryId === categoryId)) {
      return { ok: false, reason: "has-files" };
    }
    if (categories.length <= 1) return { ok: false, reason: "last-category" };
    set((state) => ({
      categories: state.categories.filter((item) => item.id !== categoryId),
    }));
    return { ok: true };
  },
}));
