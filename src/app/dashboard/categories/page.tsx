import { CategoryManager } from "@/components/dashboard/CategoryManager";
import { FolderTree, PlusCircle, Sparkles } from "lucide-react";

export default function CategoriesPage() {
  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary font-bold text-xs mb-4">
            <FolderTree size={14} />
            <span>Tổ chức thông minh</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-text leading-tight tracking-tight">
            Danh mục & <br />
            <span className="text-primary italic relative">
              Affiliate Links
              <svg className="absolute -bottom-2 left-0 w-full h-3 text-primary/20" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 25 0 50 5 T 100 5" stroke="currentColor" strokeWidth="4" fill="transparent" />
              </svg>
            </span>
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-6 py-3 bg-primary/5 rounded-2xl text-primary font-bold text-sm border border-primary/10">
            <Sparkles size={18} className="animate-pulse" />
            <span>Kéo thả để sắp xếp</span>
          </div>
        </div>
      </header>

      <div className="bg-white p-10 rounded-[4rem] border border-primary/10 shadow-sm min-h-[600px] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <div className="relative z-10">
          <CategoryManager />
        </div>
      </div>
    </div>
  );
}
