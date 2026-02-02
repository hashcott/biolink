import { BioEditor } from "@/components/dashboard/BioEditor";
import { BioPreview } from "@/components/dashboard/BioPreview";
import { Sparkles, Smartphone, Settings2 } from "lucide-react";

export default function BioManagementPage() {
  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary font-bold text-xs mb-4">
            <Settings2 size={14} />
            <span>Tùy chỉnh cá nhân hóa</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-text leading-tight tracking-tight">
            Thiết kế <br />
            <span className="text-primary italic relative">
              Trang cá nhân
              <svg className="absolute -bottom-2 left-0 w-full h-3 text-primary/20" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 25 0 50 5 T 100 5" stroke="currentColor" strokeWidth="4" fill="transparent" />
              </svg>
            </span>
          </h1>
        </div>
        <div className="flex items-center gap-2 px-6 py-3 bg-primary/5 rounded-2xl text-primary font-bold text-sm border border-primary/10">
          <Sparkles size={18} className="animate-pulse" />
          <span>Tự động lưu thay đổi</span>
        </div>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_450px] gap-12 items-start">
        <section className="space-y-8">
          <div className="bg-white p-10 rounded-[3.5rem] border border-primary/10 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="relative z-10">
              <BioEditor />
            </div>
          </div>
        </section>

        <section className="hidden xl:block sticky top-32">
          <div className="bg-white p-8 rounded-[4rem] border border-primary/10 shadow-2xl shadow-primary/5 relative overflow-hidden group">
            <div className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-r from-primary/10 via-primary to-primary/10 opacity-50" />
            
            <div className="flex items-center justify-between mb-8 px-2">
              <h3 className="text-xl font-serif font-bold flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Smartphone size={22} className="text-primary" />
                </div>
                Live Preview
              </h3>
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
              </div>
            </div>

            <div className="relative mx-auto w-full flex justify-center">
              <BioPreview />
            </div>
            
            <p className="mt-8 text-center text-text/40 font-bold text-xs uppercase tracking-widest">
              Giao diện chuẩn di động
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
