"use client";

import { useMemo, useRef, useState } from "react";
import { Download, FileUp, Pencil, Plus, Trash2, X } from "lucide-react";
import { SectionCard } from "@/components/portal/Primitives";
import { type FileCategory, type ManagedFile, useDetectionFilesStore } from "@/stores/detection-files-store";

export default function DetectionFilesPage() {
  const categories = useDetectionFilesStore((state) => state.categories);
  const files = useDetectionFilesStore((state) => state.files);
  const addFiles = useDetectionFilesStore((state) => state.addFiles);
  const deleteFile = useDetectionFilesStore((state) => state.deleteFile);
  const setFileDescription = useDetectionFilesStore((state) => state.setFileDescription);
  const setFileCategory = useDetectionFilesStore((state) => state.setFileCategory);
  const addCategory = useDetectionFilesStore((state) => state.addCategory);
  const renameCategory = useDetectionFilesStore((state) => state.renameCategory);
  const deleteCategory = useDetectionFilesStore((state) => state.deleteCategory);
  const [selectedCategoryId, setSelectedCategoryId] = useState("pcap");
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [pendingFiles, setPendingFiles] = useState<File[]>([]);
  const [selectedFilePath, setSelectedFilePath] = useState("");
  const [newCategoryName, setNewCategoryName] = useState("");
  const [editingCategoryId, setEditingCategoryId] = useState<string | null>(null);
  const [editingCategoryName, setEditingCategoryName] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  const categoryMap = useMemo(
    () => Object.fromEntries(categories.map((category) => [category.id, category.name])),
    [categories],
  );

  const onOpenUpload = () => inputRef.current?.click();

  const onSelectFiles = (event: React.ChangeEvent<HTMLInputElement>) => {
    const list = event.target.files;
    if (!list?.length) return;
    setPendingFiles(Array.from(list));
    setSelectedFilePath(event.target.value || "");
  };

  const onUploadFiles = () => {
    if (!pendingFiles.length) return;
    const uploadedAt = new Date().toISOString();
    const next: ManagedFile[] = pendingFiles.map((file) => ({
      id: `file-${createLocalId()}`,
      file,
      categoryId: selectedCategoryId,
      description: "",
      uploadedAt,
    }));
    addFiles(next);
    setPendingFiles([]);
    setSelectedFilePath("");
    if (inputRef.current) inputRef.current.value = "";
  };

  const onDeleteFile = (fileId: string) => deleteFile(fileId);

  const onDownloadFile = (item: ManagedFile) => {
    const url = URL.createObjectURL(item.file);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = item.file.name;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  };

  const onChangeDescription = (fileId: string, description: string) => {
    setFileDescription(fileId, description);
  };

  const onChangeFileCategory = (fileId: string, categoryId: string) => {
    setFileCategory(fileId, categoryId);
  };

  const onAddCategory = () => {
    const trimmed = newCategoryName.trim();
    if (!trimmed) return;
    const createdId = addCategory(trimmed);
    if (!createdId) return;
    setNewCategoryName("");
  };

  const onStartCategoryEdit = (item: FileCategory) => {
    setEditingCategoryId(item.id);
    setEditingCategoryName(item.name);
  };

  const onSaveCategoryEdit = () => {
    const id = editingCategoryId;
    const nextName = editingCategoryName.trim();
    if (!id || !nextName) return;
    renameCategory(id, nextName);
    setEditingCategoryId(null);
    setEditingCategoryName("");
  };

  const onDeleteCategory = (categoryId: string) => {
    const result = deleteCategory(categoryId);
    if (!result.ok) {
      window.alert("해당 카테고리를 사용하는 파일이 있어 삭제할 수 없습니다.");
      return;
    }
    if (selectedCategoryId === categoryId && categories.length > 1) {
      const fallback = categories.find((item) => item.id !== categoryId);
      if (fallback) setSelectedCategoryId(fallback.id);
    }
  };

  return (
    <div className="space-y-4">
      <SectionCard
        title="분석 파일 관리"
        description="분석용 파일 업로드, 카테고리 분류, 설명 관리, 다운로드/삭제"
      >
        <div className="space-y-3 rounded-xl border border-[var(--border)] p-3">
          <p className="text-sm font-medium">파일 업로드</p>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedCategoryId}
              onChange={(event) => setSelectedCategoryId(event.target.value)}
              className="rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-sm"
            >
              {categories.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={onOpenUpload}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] px-3 py-2 text-sm"
            >
              <FileUp className="h-4 w-4" />
              파일 선택
            </button>
            <button
              type="button"
              onClick={onUploadFiles}
              disabled={pendingFiles.length === 0}
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--primary)] px-3 py-2 text-sm font-medium text-[var(--primary-foreground)] disabled:opacity-60"
            >
              업로드
            </button>
            <button
              type="button"
              onClick={() => setShowCategoryModal(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] px-3 py-2 text-sm"
            >
              카테고리 관리
            </button>
            <input
              ref={inputRef}
              type="file"
              multiple
              className="hidden"
              onChange={onSelectFiles}
            />
          </div>
          <div className="rounded-lg border border-dashed border-[var(--border)] bg-[var(--muted)] p-3 text-xs text-[var(--muted-foreground)]">
            {pendingFiles.length === 0 ? (
              <p>선택된 파일이 없습니다.</p>
            ) : (
              <div className="space-y-1">
                <p className="font-medium text-[var(--foreground)]">선택된 경로: {selectedFilePath || "(브라우저 경로 비공개)"}</p>
                <p>선택된 파일({pendingFiles.length}개):</p>
                <ul className="list-disc pl-4">
                  {pendingFiles.map((file) => (
                    <li key={`${file.name}-${file.size}`}>{file.name}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <p className="text-xs text-[var(--muted-foreground)]">
            pcap, log, txt, gz 등 분석 파일을 선택한 뒤 업로드 버튼을 눌러 등록합니다.
          </p>
        </div>
      </SectionCard>

      {showCategoryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-2xl rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4 shadow-xl">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-base font-semibold">카테고리 관리</h3>
              <button
                type="button"
                onClick={() => setShowCategoryModal(false)}
                className="rounded-md border border-[var(--border)] p-1"
                aria-label="카테고리 관리 닫기"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex items-center gap-2">
              <input
                value={newCategoryName}
                onChange={(event) => setNewCategoryName(event.target.value)}
                placeholder="새 카테고리 이름"
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-sm"
              />
              <button
                type="button"
                onClick={onAddCategory}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] px-3 py-2 text-sm"
              >
                <Plus className="h-4 w-4" />
                추가
              </button>
            </div>
            <div className="space-y-2">
              {categories.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border)] px-2 py-2"
                >
                  {editingCategoryId === item.id ? (
                    <input
                      value={editingCategoryName}
                      onChange={(event) => setEditingCategoryName(event.target.value)}
                      className="w-full rounded-md border border-[var(--border)] bg-[var(--card)] px-2 py-1 text-sm"
                    />
                  ) : (
                    <p className="text-sm">{item.name}</p>
                  )}
                  <div className="flex items-center gap-1">
                    {editingCategoryId === item.id ? (
                      <>
                        <button
                          type="button"
                          onClick={onSaveCategoryEdit}
                          className="rounded-md border border-[var(--border)] px-2 py-1 text-xs"
                        >
                          저장
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingCategoryId(null)}
                          className="rounded-md border border-[var(--border)] px-2 py-1 text-xs"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => onStartCategoryEdit(item)}
                          className="rounded-md border border-[var(--border)] px-2 py-1 text-xs"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteCategory(item.id)}
                          className="rounded-md border border-[var(--border)] px-2 py-1 text-xs hover:bg-red-500/10"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={() => setShowCategoryModal(false)}
                className="rounded-lg bg-[var(--primary)] px-3 py-2 text-sm font-medium text-[var(--primary-foreground)]"
              >
                완료
              </button>
            </div>
          </div>
        </div>
      )}

      <SectionCard title="업로드 파일 리스트" description="파일별 카테고리, 설명, 다운로드/삭제 관리">
        {files.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[var(--border)] bg-[var(--muted)] p-10 text-center text-sm text-[var(--muted-foreground)]">
            업로드된 파일이 없습니다.
          </div>
        ) : (
          <div className="space-y-2">
            {files.map((item) => (
              <article key={item.id} className="rounded-xl border border-[var(--border)] p-3">
                <div className="grid gap-3 lg:grid-cols-[1.3fr_1fr_1.3fr_auto] lg:items-start">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{item.file.name}</p>
                    <p className="text-xs text-[var(--muted-foreground)]">
                      {formatFileSize(item.file.size)} · {new Date(item.uploadedAt).toLocaleString()}
                    </p>
                  </div>

                  <select
                    value={item.categoryId}
                    onChange={(event) => onChangeFileCategory(item.id, event.target.value)}
                    className="rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-sm"
                  >
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {categoryMap[category.id]}
                      </option>
                    ))}
                  </select>

                  <input
                    value={item.description}
                    onChange={(event) => onChangeDescription(item.id, event.target.value)}
                    placeholder="description 입력"
                    className="w-full rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-sm"
                  />

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onDownloadFile(item)}
                      className="rounded-md border border-[var(--border)] px-2 py-2 text-xs"
                      title="다운로드"
                    >
                      <Download className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteFile(item.id)}
                      className="rounded-md border border-[var(--border)] px-2 py-2 text-xs hover:bg-red-500/10"
                      title="삭제"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </SectionCard>
    </div>
  );
}

function formatFileSize(size: number) {
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
  if (size < 1024 * 1024 * 1024) return `${(size / (1024 * 1024)).toFixed(1)} MB`;
  return `${(size / (1024 * 1024 * 1024)).toFixed(1)} GB`;
}

function createLocalId() {
  if (typeof globalThis !== "undefined" && globalThis.crypto && "randomUUID" in globalThis.crypto) {
    return globalThis.crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}
