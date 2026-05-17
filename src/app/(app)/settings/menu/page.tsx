"use client";

import { useEffect, useMemo, useState } from "react";
import {
  DndContext,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import { SortableContext, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import type { NetOpsCategory } from "@/lib/module-registry";
import { CSS } from "@dnd-kit/utilities";
import { categories, modules } from "@/lib/module-registry";
import { getRuntimeCategories, getRuntimeModules } from "@/lib/runtime-modules";
import { iconOptions } from "@/lib/icon-registry";
import { useMenuStore } from "@/stores/menu-store";
import { SectionCard } from "@/components/portal/Primitives";
import { cn } from "@/lib/cn";

export default function SettingsMenuPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));
  const store = useMenuStore();
  const [newCategoryLabel, setNewCategoryLabel] = useState("");
  const [newCategoryDescription, setNewCategoryDescription] = useState("");
  const [newLabel, setNewLabel] = useState("");
  const [newPath, setNewPath] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newCategoryId, setNewCategoryId] = useState("monitoring");
  const runtimeCategories = useMemo(
    () =>
      getRuntimeCategories(
        store.customCategories,
        store.deletedBuiltInCategories,
        store.categoryIcons,
      ),
    [store.customCategories, store.deletedBuiltInCategories, store.categoryIcons],
  );
  const runtimeModules = useMemo(
    () =>
      getRuntimeModules(
        store.customModules,
        store.deletedBuiltInModules,
        runtimeCategories,
        store.moduleIcons,
      ),
    [store.customModules, store.deletedBuiltInModules, runtimeCategories, store.moduleIcons],
  );

  const orderedCategories = useMemo(
    () =>
      store.categoryOrder
        .map((id) => runtimeCategories.find((category) => category.id === id))
        .filter((category): category is NonNullable<typeof category> => Boolean(category)),
    [runtimeCategories, store.categoryOrder],
  );
  const deletedBuiltInCategories = useMemo(
    () =>
      store.deletedBuiltInCategories
        .map((id) => categories.find((item) => item.id === id))
        .filter((item): item is NonNullable<typeof item> => Boolean(item)),
    [store.deletedBuiltInCategories],
  );
  const deletedBuiltIns = useMemo(
    () =>
      store.deletedBuiltInModules
        .map((id) => modules.find((item) => item.id === id))
        .filter((item): item is NonNullable<typeof item> => Boolean(item)),
    [store.deletedBuiltInModules],
  );

  const onCategoryDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    store.moveCategory(String(active.id), String(over.id));
  };
  const onAddModule = () => {
    if (!newLabel.trim()) return;
    store.addCustomModule({
      categoryId: newCategoryId,
      label: newLabel.trim(),
      description: newDescription.trim() || "사용자 정의 메뉴",
      path: newPath.trim() || `/custom/${Date.now()}`,
    });
    setNewLabel("");
    setNewPath("");
    setNewDescription("");
  };
  const onAddCategory = () => {
    if (!newCategoryLabel.trim()) return;
    const id = store.addCustomCategory({
      label: newCategoryLabel.trim(),
      description: newCategoryDescription.trim() || "사용자 정의 카테고리",
    });
    setNewCategoryId(id);
    setNewCategoryLabel("");
    setNewCategoryDescription("");
  };

  if (!mounted) {
    return (
      <SectionCard title="메뉴 구성" description="설정 로딩 중...">
        <div className="h-20 rounded-xl bg-[var(--muted)]" />
      </SectionCard>
    );
  }

  return (
    <div className="space-y-4">
      <SectionCard title="카테고리 추가" description="사이드바 상위 카테고리를 직접 생성/관리합니다.">
        <div className="grid gap-2 md:grid-cols-2">
          <input
            data-testid="new-category-label"
            className="rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-sm"
            placeholder="카테고리 이름 (예: Operations Lab)"
            value={newCategoryLabel}
            onChange={(event) => setNewCategoryLabel(event.target.value)}
          />
          <input
            data-testid="new-category-description"
            className="rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-sm"
            placeholder="설명 (선택)"
            value={newCategoryDescription}
            onChange={(event) => setNewCategoryDescription(event.target.value)}
          />
          <button
            data-testid="add-category-button"
            type="button"
            onClick={onAddCategory}
            className="rounded-lg bg-[var(--primary)] px-3 py-2 text-sm font-medium text-[var(--primary-foreground)] disabled:opacity-60 md:col-span-2"
            disabled={!newCategoryLabel.trim()}
          >
            카테고리 추가
          </button>
        </div>
      </SectionCard>

      <SectionCard title="메뉴 추가" description="사용자 정의 메뉴를 생성해 사이드바에 추가합니다.">
        <div className="grid gap-2 md:grid-cols-2">
          <input
            data-testid="new-module-label"
            className="rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-sm"
            placeholder="메뉴 이름 (예: 장애 대응 센터)"
            value={newLabel}
            onChange={(event) => setNewLabel(event.target.value)}
          />
          <input
            data-testid="new-module-path"
            className="rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-sm"
            placeholder="경로 (예: /custom/incident-hub)"
            value={newPath}
            onChange={(event) => setNewPath(event.target.value)}
          />
          <input
            data-testid="new-module-description"
            className="rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-sm md:col-span-2"
            placeholder="설명 (선택)"
            value={newDescription}
            onChange={(event) => setNewDescription(event.target.value)}
          />
          <select
            data-testid="new-module-category"
            value={newCategoryId}
            onChange={(event) => setNewCategoryId(event.target.value)}
            className="rounded-lg border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-sm"
          >
            {runtimeCategories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.label}
              </option>
            ))}
          </select>
          <button
            data-testid="add-module-button"
            type="button"
            onClick={onAddModule}
            className="rounded-lg bg-[var(--primary)] px-3 py-2 text-sm font-medium text-[var(--primary-foreground)] disabled:opacity-60"
            disabled={!newLabel.trim()}
          >
            메뉴 추가
          </button>
        </div>
      </SectionCard>

      <SectionCard
        title="메뉴 구성"
        description="사이드바 카테고리/서브메뉴 표시, 순서, 별칭, 즐겨찾기 설정"
        right={
          <div className="flex items-center gap-2">
            {store.hasUnsavedChanges && <span className="text-xs text-[var(--warning)]">저장되지 않은 변경</span>}
            <button
              type="button"
              onClick={store.discardChanges}
              className="rounded-lg border border-[var(--border)] px-3 py-1.5 text-sm hover:bg-[var(--muted)]"
              disabled={!store.hasUnsavedChanges}
            >
              취소
            </button>
            <button
              type="button"
              onClick={store.saveChanges}
              className="rounded-lg bg-[var(--primary)] px-3 py-1.5 text-sm font-medium text-[var(--primary-foreground)] disabled:opacity-60"
              disabled={!store.hasUnsavedChanges}
            >
              저장
            </button>
            <button
              type="button"
              onClick={store.resetMenu}
              className="rounded-lg border border-[var(--border)] px-3 py-1.5 text-sm hover:bg-[var(--muted)]"
            >
              기본값 복원
            </button>
          </div>
        }
      >
        <p className="mb-3 text-xs text-[var(--muted-foreground)]">
          표시 체크박스 상태는 즉시 사이드바와 커맨드 팔레트에 반영됩니다.
        </p>
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onCategoryDragEnd}>
          <SortableContext items={orderedCategories.map((category) => category.id)} strategy={verticalListSortingStrategy}>
            <div className="space-y-2">
              {orderedCategories.map((category) => (
                <CategoryItem key={category.id} category={category} runtimeModules={runtimeModules} />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      </SectionCard>

      <SectionCard title="카테고리 관리" description="카테고리를 삭제하면 해당 카테고리의 메뉴도 함께 숨겨집니다.">
        <div className="space-y-2">
          {orderedCategories.map((category) => {
            const isSettings = category.id === "settings";
            return (
              <div key={category.id} className="flex items-center justify-between rounded-lg border border-[var(--border)] p-2">
                <div>
                  <p className="text-sm font-medium">{category.label}</p>
                  <p className="text-xs text-[var(--muted-foreground)]">{category.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => store.deleteCategory(category.id)}
                  disabled={isSettings}
                  className="rounded-lg border border-[var(--border)] px-2 py-1 text-xs hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  삭제
                </button>
              </div>
            );
          })}
        </div>
      </SectionCard>

      {deletedBuiltInCategories.length > 0 && (
        <SectionCard title="삭제된 기본 카테고리" description="복원하면 카테고리와 기본 메뉴가 함께 돌아옵니다.">
          <div className="space-y-2">
            {deletedBuiltInCategories.map((item) => (
              <div key={item.id} className="flex items-center justify-between rounded-lg border border-[var(--border)] p-2">
                <div>
                  <p className="text-sm font-medium">{item.label}</p>
                  <p className="text-xs text-[var(--muted-foreground)]">{item.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => store.restoreBuiltInCategory(item.id)}
                  className="rounded-lg border border-[var(--border)] px-2 py-1 text-xs hover:bg-[var(--muted)]"
                >
                  복원
                </button>
              </div>
            ))}
          </div>
        </SectionCard>
      )}

      {deletedBuiltIns.length > 0 && (
        <SectionCard title="삭제된 기본 메뉴" description="복원하면 다시 카테고리 하단에 표시됩니다.">
          <div className="space-y-2">
            {deletedBuiltIns.map((item) => (
              <div key={item.id} className="flex items-center justify-between rounded-lg border border-[var(--border)] p-2">
                <div>
                  <p className="text-sm font-medium">{item.label}</p>
                  <p className="text-xs text-[var(--muted-foreground)]">{item.path}</p>
                </div>
                <button
                  type="button"
                  onClick={() => store.restoreBuiltInModule(item.id)}
                  className="rounded-lg border border-[var(--border)] px-2 py-1 text-xs hover:bg-[var(--muted)]"
                >
                  복원
                </button>
              </div>
            ))}
          </div>
        </SectionCard>
      )}
    </div>
  );
}

function CategoryItem({
  category,
  runtimeModules,
}: {
  category: NetOpsCategory;
  runtimeModules: ReturnType<typeof getRuntimeModules>;
}) {
  const store = useMenuStore();
  const moduleSensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));
  const sortable = useSortable({ id: category.id });
  const style = {
    transform: CSS.Transform.toString(sortable.transform),
    transition: sortable.transition,
  };

  const moduleIds = store.moduleOrder[category.id] ?? [];
  const orderedModules = moduleIds
    .map((id) => runtimeModules.find((module) => module.id === id))
    .filter((module): module is NonNullable<typeof module> => Boolean(module));

  const onModuleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    store.moveModule(category.id, String(active.id), String(over.id));
  };

  return (
    <section
      data-testid={`settings-category-${category.id}`}
      ref={sortable.setNodeRef}
      style={style}
      className={cn(
        "rounded-xl border border-[var(--border)] bg-[var(--card)] p-3",
        sortable.isDragging && "opacity-70",
      )}
    >
      <div className="flex items-center gap-3">
        <button
          type="button"
          {...sortable.attributes}
          {...sortable.listeners}
          className="cursor-grab rounded-md border border-[var(--border)] px-2 py-1 text-xs active:cursor-grabbing"
          aria-label={`${category.label} sort handle`}
        >
          Drag
        </button>
        <p className="flex-1 font-medium">{category.label}</p>
        <select
          value={store.categoryIcons[category.id] ?? ""}
          onChange={(event) => store.setCategoryIcon(category.id, event.target.value)}
          className="rounded-md border border-[var(--border)] bg-[var(--card)] px-2 py-1 text-xs"
          title="카테고리 아이콘"
        >
          <option value="">기본 아이콘</option>
          {iconOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <label className="flex items-center gap-2 text-sm">
          <input
            data-testid={`toggle-category-visible-${category.id}`}
            type="checkbox"
            checked={!store.hiddenCategories.includes(category.id)}
            onChange={(event) => store.setCategoryVisibility(category.id, event.target.checked)}
          />
          표시
        </label>
      </div>

      <DndContext sensors={moduleSensors} collisionDetection={closestCenter} onDragEnd={onModuleDragEnd}>
        <SortableContext items={orderedModules.map((module) => module.id)} strategy={verticalListSortingStrategy}>
          <div className="mt-3 space-y-2">
            {orderedModules.map((module) => (
              <ModuleItem key={module.id} moduleId={module.id} />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </section>
  );
}

function ModuleItem({ moduleId }: { moduleId: string }) {
  const store = useMenuStore();
  const runtimeCategories = getRuntimeCategories(
    store.customCategories,
    store.deletedBuiltInCategories,
    store.categoryIcons,
  );
  const runtimeModules = getRuntimeModules(
    store.customModules,
    store.deletedBuiltInModules,
    runtimeCategories,
    store.moduleIcons,
  );
  const module = runtimeModules.find((item) => item.id === moduleId);
  const isCustomModule = moduleId.startsWith("custom.");
  const customModule = store.customModules.find((item) => item.id === moduleId);
  const sortable = useSortable({ id: moduleId });
  const style = {
    transform: CSS.Transform.toString(sortable.transform),
    transition: sortable.transition,
  };
  if (!module) return null;

  return (
    <article
      data-testid={`settings-module-${module.id}`}
      ref={sortable.setNodeRef}
      style={style}
      className={cn(
        "rounded-lg border border-[var(--border)] bg-[var(--muted)] px-3 py-2",
        sortable.isDragging && "opacity-70",
      )}
    >
      <div className="flex items-center gap-2">
        <button
          type="button"
          {...sortable.attributes}
          {...sortable.listeners}
          className="cursor-grab rounded-md border border-[var(--border)] px-1.5 py-0.5 text-xs active:cursor-grabbing"
          aria-label={`${module.label} sort handle`}
        >
          ::
        </button>
        <p className="min-w-0 flex-1 truncate text-sm font-medium">{module.label}</p>
        <select
          value={store.moduleIcons[module.id] ?? ""}
          onChange={(event) => store.setModuleIcon(module.id, event.target.value)}
          className="rounded-md border border-[var(--border)] bg-[var(--card)] px-2 py-1 text-xs"
          title="메뉴 아이콘"
        >
          <option value="">기본 아이콘</option>
          {iconOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <label className="flex items-center gap-1 text-xs">
          <input
            data-testid={`toggle-module-visible-${module.id}`}
            type="checkbox"
            checked={!store.hiddenModules.includes(module.id)}
            onChange={(event) => store.setModuleVisibility(module.id, event.target.checked)}
          />
          표시
        </label>
        <label className="flex items-center gap-1 text-xs">
          <input
            type="checkbox"
            checked={store.pinned.includes(module.id)}
            onChange={() => store.togglePinned(module.id)}
          />
          핀
        </label>
        <button
          type="button"
          onClick={() => store.deleteModule(module.id)}
          className="rounded-md border border-[var(--border)] px-1.5 py-0.5 text-xs hover:bg-red-500/10"
        >
          삭제
        </button>
      </div>
      <div className="mt-2">
        <input
          type="text"
          className="w-full rounded-md border border-[var(--border)] bg-[var(--card)] px-2 py-1 text-sm"
          placeholder={`별칭 (기본: ${module.label})`}
          value={store.customLabels[module.id] ?? ""}
          onChange={(event) => store.setCustomLabel(module.id, event.target.value)}
        />
      </div>
      {isCustomModule && customModule && (
        <div className="mt-2 grid gap-2 md:grid-cols-2">
          <input
            type="text"
            className="w-full rounded-md border border-[var(--border)] bg-[var(--card)] px-2 py-1 text-sm"
            placeholder="경로"
            value={customModule.path}
            onChange={(event) =>
              store.updateCustomModule(module.id, {
                path: event.target.value,
              })
            }
          />
          <input
            type="text"
            className="w-full rounded-md border border-[var(--border)] bg-[var(--card)] px-2 py-1 text-sm"
            placeholder="설명"
            value={customModule.description}
            onChange={(event) =>
              store.updateCustomModule(module.id, {
                description: event.target.value,
              })
            }
          />
        </div>
      )}
    </article>
  );
}
