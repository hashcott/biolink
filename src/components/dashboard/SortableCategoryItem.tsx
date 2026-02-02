"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Pencil, Trash2, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { ProductManager } from "./ProductManager";

interface Props {
  id: string;
  name: string;
  description?: string | null;
  onEdit: () => void;
  onDelete: () => void;
}

export function SortableCategoryItem({ id, name, description, onEdit, onDelete }: Props) {
  const [isExpanded, setIsExpanded] = useState(true);
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 10 : 1,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`bg-white rounded-[2rem] border-2 transition-all ${
        isDragging ? "border-primary shadow-2xl scale-105" : "border-primary/5 shadow-xl shadow-primary/5"
      } overflow-hidden`}
    >
      <div className="p-6 flex items-center gap-6 group">
        <div
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing p-2 hover:bg-primary/10 rounded-xl text-primary/30 transition-colors"
        >
          <GripVertical size={24} />
        </div>
        
        <div className="flex-1 cursor-pointer" onClick={() => setIsExpanded(!isExpanded)}>
          <div className="flex items-center gap-3">
            <h3 className="text-xl font-serif font-bold text-text group-hover:text-primary transition-colors">{name}</h3>
            <div className={`p-1 rounded-full transition-transform duration-300 ${isExpanded ? "rotate-180 bg-primary/10 text-primary" : "bg-text/5 text-text/30"}`}>
              <ChevronDown size={18} />
            </div>
          </div>
          {description && <p className="text-base text-text/60 mt-1 font-medium">{description}</p>}
        </div>

        <div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEdit();
            }}
            className="p-3 text-primary hover:bg-primary/10 rounded-2xl transition-all hover:rotate-6"
            title="Chỉnh sửa"
          >
            <Pencil size={20} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            className="p-3 text-orange-500 hover:bg-orange-50 rounded-2xl transition-all hover:-rotate-6"
            title="Xóa"
          >
            <Trash2 size={20} />
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="px-6 pb-6 bg-white animate-in slide-in-from-top-2 duration-300">
          <div className="h-px bg-primary/5 mb-6" />
          <ProductManager categoryId={id} />
        </div>
      )}
    </div>
  );
}
