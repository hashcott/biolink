"use client";

import { LayoutDashboard, TrendingUp, Users, MousePointerClick, ArrowUpRight, Plus, Package, FolderTree, Sparkles } from "lucide-react";
import Link from "next/link";
import { api } from "@/trpc/client";
import { useSession } from "next-auth/react";

export default function DashboardOverview() {
  const { data: session } = useSession();
  const { data: bio } = api.bio.getMine.useQuery();

  const stats = [
    { label: "Tổng lượt xem", value: "2,543", icon: Users, trend: "+12.5%", color: "text-blue-500", bg: "bg-blue-50" },
    { label: "Số lượt click link", value: "842", icon: MousePointerClick, trend: "+8.2%", color: "text-primary", bg: "bg-primary/5" },
    { label: "Tỷ lệ chuyển đổi", value: "3.2%", icon: TrendingUp, trend: "+2.4%", color: "text-green-500", bg: "bg-green-50" },
    { label: "Tổng sản phẩm", value: bio?.categories?.reduce((acc: number, cat: any) => acc + cat.products.length, 0) || 0, icon: Package, trend: "Stable", color: "text-orange-500", bg: "bg-orange-50" },
  ];

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      {/* Welcome Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary font-bold text-xs mb-4">
            <Sparkles size={14} />
            <span>Dành cho Creator chuyên nghiệp</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-text leading-tight tracking-tight">
            Chào mừng trở lại, <br />
            <span className="text-primary italic relative">
              {session?.user?.name || "Creator"}
              <svg className="absolute -bottom-2 left-0 w-full h-3 text-primary/20" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 25 0 50 5 T 100 5" stroke="currentColor" strokeWidth="4" fill="transparent" />
              </svg>
            </span>! 👋
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard/categories"
            className="flex items-center gap-3 px-8 py-4 bg-primary text-white rounded-[2rem] font-bold shadow-xl shadow-primary/20 hover:-translate-y-1 hover:shadow-2xl transition-all group"
          >
            <Plus size={24} className="group-hover:rotate-90 transition-transform duration-300" />
            Thêm Link mới
          </Link>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-8 rounded-[3rem] border border-primary/10 shadow-sm hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 group cursor-pointer relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/10 transition-colors" />
            <div className="flex items-start justify-between mb-6 relative z-10">
              <div className={`w-14 h-14 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                <stat.icon size={28} />
              </div>
              <span className="text-xs font-bold px-3 py-1 bg-green-50 text-green-600 rounded-full border border-green-100">{stat.trend}</span>
            </div>
            <p className="text-text/50 text-sm font-bold uppercase tracking-widest mb-2 relative z-10">{stat.label}</p>
            <h3 className="text-4xl font-serif font-bold text-text relative z-10">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Recent Activity / Quick Actions */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-10 rounded-[3.5rem] border border-primary/10 shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
              <LayoutDashboard size={120} className="text-primary rotate-12" />
            </div>
            
            <div className="flex items-center justify-between mb-10 relative z-10">
              <h3 className="text-3xl font-serif font-bold flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Sparkles className="text-primary" size={24} />
                </div>
                Hoạt động gần đây
              </h3>
              <button className="text-primary font-bold text-sm hover:underline px-4 py-2 bg-primary/5 rounded-full">Xem tất cả</button>
            </div>
            
            <div className="space-y-4 relative z-10">
              {[
                { title: "Sản phẩm mới được thêm", desc: "Máy ảnh Sony Alpha A7III", time: "2 giờ trước", icon: Package, color: "text-blue-500", bg: "bg-blue-50" },
                { title: "Danh mục được cập nhật", desc: "Đồ công nghệ yêu thích", time: "5 giờ trước", icon: FolderTree, color: "text-primary", bg: "bg-primary/5" },
                { title: "Thay đổi giao diện", desc: "Cập nhật ảnh đại diện mới", time: "Yesterday", icon: Users, color: "text-green-500", bg: "bg-green-50" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-6 p-6 rounded-[2rem] hover:bg-background transition-all duration-300 cursor-pointer group/item border border-transparent hover:border-primary/10">
                  <div className={`w-14 h-14 ${item.bg} ${item.color} rounded-2xl flex items-center justify-center group-hover/item:scale-110 transition-all duration-500`}>
                    <item.icon size={24} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-xl text-text mb-1">{item.title}</h4>
                    <p className="text-text/60 font-medium">{item.desc}</p>
                  </div>
                  <span className="text-sm font-bold text-text/30 bg-text/5 px-3 py-1 rounded-full">{item.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Pro Tips / Promo */}
        <div className="space-y-8">
          <div className="bg-primary rounded-[3.5rem] p-10 text-white relative overflow-hidden shadow-2xl shadow-primary/30 group">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-110 transition-transform duration-700" />
            <div className="relative z-10">
              <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-md">
                <TrendingUp size={32} />
              </div>
              <h3 className="text-3xl font-serif font-bold mb-4">Nâng cấp Pro</h3>
              <p className="text-white/80 mb-8 font-medium text-lg leading-relaxed">Mở khóa tính năng phân tích chi tiết và tùy chỉnh domain riêng để chuyên nghiệp hơn.</p>
              <button className="w-full py-5 bg-white text-primary rounded-[2rem] font-bold text-lg hover:shadow-xl hover:-translate-y-1 transition-all active:scale-95 shadow-lg">
                Nâng cấp ngay
              </button>
            </div>
          </div>

          <div className="bg-white p-10 rounded-[3.5rem] border border-primary/10 shadow-sm relative group overflow-hidden">
            <div className="absolute -bottom-4 -right-4 text-primary/5 rotate-12 group-hover:rotate-0 transition-transform duration-500">
              <Sparkles size={100} />
            </div>
            <h4 className="font-bold text-xl mb-6 flex items-center gap-3 relative z-10">
              <div className="w-8 h-8 bg-cta/10 rounded-lg flex items-center justify-center text-cta">
                <ArrowUpRight size={20} />
              </div>
              Tip của ngày
            </h4>
            <p className="text-lg text-text/60 leading-relaxed font-medium relative z-10">
              Sắp xếp các sản phẩm hot nhất lên đầu danh mục để tăng tỷ lệ click lên đến <span className="text-primary font-bold">25%</span>!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
