"use client";

import { PieChart, TrendingUp, Calendar, ArrowDownRight, ArrowUpRight } from "lucide-react";

export default function AnalyticsPage() {
  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary font-bold text-xs mb-4">
            <PieChart size={14} />
            <span>Dữ liệu thời gian thực</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-text leading-tight tracking-tight">
            Thống kê & <br />
            <span className="text-primary italic relative">
              Phân tích
              <svg className="absolute -bottom-2 left-0 w-full h-3 text-primary/20" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 25 0 50 5 T 100 5" stroke="currentColor" strokeWidth="4" fill="transparent" />
              </svg>
            </span>
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-6 py-3 bg-white border-2 border-primary/10 rounded-2xl font-bold text-text/60">
            <Calendar size={20} />
            <span>30 ngày qua</span>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { label: "Lượt xem 30 ngày", value: "12,402", trend: "+14%", up: true, bg: "bg-blue-50", color: "text-blue-500" },
          { label: "Click trung bình/ngày", value: "142", trend: "-5%", up: false, bg: "bg-red-50", color: "text-red-500" },
          { label: "Thu nhập ước tính", value: "2.4M", trend: "+8%", up: true, bg: "bg-green-50", color: "text-green-500" },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-8 rounded-[3rem] border border-primary/10 shadow-sm hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 group cursor-pointer relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/10 transition-colors" />
            <p className="text-text/50 text-sm font-bold mb-4 uppercase tracking-widest relative z-10">{stat.label}</p>
            <div className="flex items-end justify-between relative z-10">
              <h3 className="text-4xl font-serif font-bold text-text">{stat.value}</h3>
              <div className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm font-bold ${stat.up ? 'bg-green-50 text-green-500' : 'bg-red-50 text-red-500'}`}>
                {stat.up ? <ArrowUpRight size={18} /> : <ArrowDownRight size={18} />}
                {stat.trend}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white p-12 rounded-[4rem] border border-primary/10 shadow-sm min-h-[500px] flex flex-col items-center justify-center text-center relative overflow-hidden group">
        <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        <div className="relative z-10">
          <div className="w-24 h-24 bg-primary/10 rounded-[2rem] flex items-center justify-center text-primary mb-8 mx-auto rotate-6 group-hover:rotate-0 transition-transform duration-500">
            <TrendingUp size={48} />
          </div>
          <h3 className="text-4xl font-serif font-bold text-text mb-4">Biểu đồ đang được tổng hợp</h3>
          <p className="text-xl text-text/50 max-w-xl mx-auto leading-relaxed font-medium">
            Chúng tôi đang xử lý hàng ngàn dữ liệu để mang lại cho bạn cái nhìn trực quan nhất. Các biểu đồ chi tiết sẽ xuất hiện ở đây sau khi hoàn tất.
          </p>
          <div className="mt-12 flex gap-4 justify-center">
            <div className="w-3 h-3 bg-primary/20 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
            <div className="w-3 h-3 bg-primary/20 rounded-full animate-bounce" style={{ animationDelay: '200ms' }} />
            <div className="w-3 h-3 bg-primary/20 rounded-full animate-bounce" style={{ animationDelay: '400ms' }} />
          </div>
        </div>
      </div>
    </div>
  );
}
