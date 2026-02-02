"use client";

import { useState } from "react";
import { api } from "@/trpc/client";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import { Plus, FolderTree } from "lucide-react";
import { SortableCategoryItem } from "./SortableCategoryItem";
import { Modal } from "../ui/Modal";

export function CategoryManager() {
  const utils = api.useUtils();
  const { data: categories, isLoading } = api.category.getAll.useQuery();
  
  const [isAdding, setIsAdding] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");
  
  // Edit state
  const [editingCategory, setEditingCategory] = useState<any>(null);
  const [editForm, setEditForm] = useState({
    name: "",
    description: "",
  });

  const createCategory = api.category.create.useMutation({
    onSuccess: () => {
      utils.category.getAll.invalidate();
      setIsAdding(false);
      setNewCategoryName("");
    },
  });

  const updateCategory = api.category.update.useMutation({
    onSuccess: () => {
      utils.category.getAll.invalidate();
      setEditingCategory(null);
    },
  });

  const reorderCategories = api.category.reorder.useMutation();
  const deleteCategory = api.category.delete.useMutation({
    onSuccess: () => utils.category.getAll.invalidate(),
  });

  const handleStartEdit = (category: any) => {
    setEditingCategory(category);
    setEditForm({
      name: category.name,
      description: category.description || "",
    });
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCategory) return;
    await updateCategory.mutateAsync({
      id: editingCategory.id,
      ...editForm,
    });
  };

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id && categories) {
      const oldIndex = categories.findIndex((c) => c.id === active.id);
      const newIndex = categories.findIndex((c) => c.id === over.id);

      const newItems = arrayMove(categories, oldIndex, newIndex);
      
      // Optimistic update
      utils.category.getAll.setData(undefined, newItems);

      reorderCategories.mutate(
        newItems.map((item, index) => ({
          id: item.id,
          order: index,
        }))
      );
    }
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategoryName) return;
    createCategory.mutate({ name: newCategoryName });
  };

  if (isLoading) return <div>Đang tải danh mục...</div>;

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-serif font-bold text-text">Danh sách danh mục</h2>
        <button
          onClick={() => setIsAdding(true)}
          className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-2xl hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 hover:-translate-y-1 font-bold"
        >
          <Plus size={20} />
          Thêm danh mục
        </button>
      </div>

      {isAdding && (
        <form
          onSubmit={handleCreate}
          className="bg-background/50 p-6 rounded-[2rem] border-2 border-primary/10 shadow-sm flex gap-4 items-center animate-in zoom-in-95 duration-300"
        >
          <input
            autoFocus
            type="text"
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
            placeholder="Tên danh mục mới..."
            className="flex-1 px-5 py-3 bg-white border-2 border-primary/5 rounded-xl focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all font-medium text-text"
          />
          <button
            type="submit"
            disabled={createCategory.isPending}
            className="bg-primary text-white px-6 py-3 rounded-xl hover:bg-primary/90 disabled:opacity-50 font-bold shadow-md"
          >
            Lưu
          </button>
          <button
            type="button"
            onClick={() => setIsAdding(false)}
            className="px-4 py-3 text-text/50 hover:text-text font-bold transition-colors"
          >
            Hủy
          </button>
        </form>
      )}

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
        modifiers={[restrictToVerticalAxis]}
      >
        <SortableContext
          items={categories?.map((c) => c.id) || []}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-4">
            {categories?.map((category) => (
              <SortableCategoryItem
                key={category.id}
                id={category.id}
                name={category.name}
                description={category.description}
                onEdit={() => handleStartEdit(category)}
                onDelete={() => {
                  if (confirm("Bạn có chắc chắn muốn xóa danh mục này?")) {
                    deleteCategory.mutate({ id: category.id });
                  }
                }}
              />
            ))}
            {categories?.length === 0 && !isAdding && (
              <div className="text-center py-20 bg-background/30 rounded-[3rem] border-2 border-dashed border-primary/10 text-text/40">
                <FolderTree size={48} className="mx-auto mb-4 opacity-20" />
                <p className="text-lg font-medium">Chưa có danh mục nào.</p>
                <p className="text-sm">Hãy thêm danh mục đầu tiên của bạn!</p>
              </div>
            )}
          </div>
        </SortableContext>
      </DndContext>

      {/* Edit Category Modal */}
      <Modal
        isOpen={!!editingCategory}
        onClose={() => setEditingCategory(null)}
        title="Chỉnh sửa danh mục"
      >
        <form onSubmit={handleUpdate} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-text/60 uppercase tracking-widest ml-1">Tên danh mục</label>
            <input
              type="text"
              value={editForm.name}
              onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
              className="w-full px-5 py-4 bg-background/50 border-2 border-primary/5 rounded-2xl focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all font-medium text-text"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-text/60 uppercase tracking-widest ml-1">Mô tả (không bắt buộc)</label>
            <textarea
              value={editForm.description}
              onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
              className="w-full px-5 py-4 bg-background/50 border-2 border-primary/5 rounded-2xl focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none h-32 transition-all resize-none font-medium text-text"
            />
          </div>
          <div className="flex gap-4 pt-2">
            <button
              type="button"
              onClick={() => setEditingCategory(null)}
              className="flex-1 py-4 bg-background text-text font-bold rounded-2xl hover:bg-primary/5 transition-all"
            >
              Hủy
            </button>
            <button
              type="submit"
              disabled={updateCategory.isPending}
              className="flex-[2] py-4 bg-primary text-white font-bold rounded-2xl hover:bg-primary/90 shadow-xl shadow-primary/20 transition-all disabled:opacity-50"
            >
              {updateCategory.isPending ? "Đang lưu..." : "Cập nhật danh mục"}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
