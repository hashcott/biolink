"use client";

import { Settings, User, Bell, Shield, Palette, Globe, ChevronRight, Sparkles, AlertTriangle } from "lucide-react";

export default function SettingsPage() {
  const sections = [
    { icon: User, label: "Tài khoản", desc: "Quản lý thông tin cá nhân và mật khẩu", color: "bg-blue-500" },
    { icon: Palette, label: "Giao diện", desc: "Tùy chỉnh chế độ sáng/tối và màu sắc admin", color: "bg-pink-500" },
    { icon: Globe, label: "Tên miền", desc: "Cài đặt custom domain (Pro)", color: "bg-purple-500" },
    { icon: Bell, label: "Thông báo", desc: "Cấu hình thông báo về lượt click mới", color: "bg-orange-500" },
    { icon: Shield, label: "Bảo mật", desc: "Xác thực 2 lớp và lịch sử đăng nhập", color: "bg-emerald-500" },
  ];

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <header className="relative">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-bold text-xs mb-4 animate-bounce">
          <Sparkles size={14} />
          <span>System Config</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-text mb-3 flex items-center gap-3">
          <div className="p-3 bg-white rounded-2xl shadow-xl shadow-primary/5 border border-primary/10">
            <Settings className="text-primary animate-spin-slow" size={32} />
          </div>
          Cài đặt <span className="text-primary italic relative">
            hệ thống
            <svg className="absolute -bottom-2 left-0 w-full h-3 text-cta/30" viewBox="0 0 100 10" preserveAspectRatio="none">
              <path d="M0 5 Q 25 0 50 5 T 100 5" stroke="currentColor" strokeWidth="4" fill="transparent" />
            </svg>
          </span>
        </h1>
        <p className="text-xl text-text/60 font-medium">Quản lý cấu hình tài khoản và trải nghiệm cá nhân của bạn.</p>
      </header>

      <div className="grid gap-6">
        <div className="bg-white rounded-[3rem] border-2 border-primary/5 shadow-2xl shadow-primary/5 overflow-hidden">
          <div className="divide-y-2 divide-primary/5">
            {sections.map((item, i) => (
              <div key={i} className="p-8 hover:bg-primary/[0.02] transition-all cursor-pointer flex items-center justify-between group">
                <div className="flex items-center gap-6">
                  <div className={`w-14 h-14 ${item.color} rounded-[1.25rem] flex items-center justify-center text-white shadow-lg shadow-current/20 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                    <item.icon size={26} />
                  </div>
                  <div>
                    <h3 className="font-bold text-text text-xl group-hover:text-primary transition-colors">{item.label}</h3>
                    <p className="text-text/50 font-medium">{item.desc}</p>
                  </div>
                </div>
                <div className="w-12 h-12 rounded-full bg-background border-2 border-primary/5 flex items-center justify-center text-text/20 group-hover:text-primary group-hover:border-primary group-hover:bg-primary/5 transition-all duration-300">
                  <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative group">
          <div className="absolute inset-0 bg-red-500/5 blur-2xl rounded-[3rem] opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative p-10 bg-red-50/50 rounded-[3rem] border-2 border-red-100 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-6 text-center md:text-left">
              <div className="w-16 h-16 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center shadow-lg shadow-red-200/50">
                <AlertTriangle size={32} />
              </div>
              <div>
                <h3 className="text-red-600 font-bold text-2xl">Vùng nguy hiểm</h3>
                <p className="text-red-500/60 font-medium">Xóa vĩnh viễn tài khoản và tất cả dữ liệu Bio Link của bạn. Hành động này không thể hoàn tác.</p>
              </div>
            </div>
            <button className="whitespace-nowrap px-8 py-4 bg-red-600 text-white rounded-2xl font-bold text-lg hover:bg-red-700 hover:shadow-xl hover:shadow-red-200 transition-all active:scale-95">
              Xóa tài khoản
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
