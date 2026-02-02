"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Layout, Search, Share2, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-text selection:bg-primary/20">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-primary/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
              <Sparkles size={24} />
            </div>
            <span className="text-2xl font-serif font-bold tracking-tight">BioLink</span>
          </div>
          <div className="hidden md:flex items-center gap-8 font-medium">
            <a href="#features" className="hover:text-primary transition-colors duration-200 cursor-pointer">Tính năng</a>
            <a href="#showcase" className="hover:text-primary transition-colors duration-200 cursor-pointer">Khám phá</a>
            <Link 
              href="/dashboard" 
              className="bg-cta text-white px-6 py-2.5 rounded-full font-semibold hover:opacity-90 transition-all duration-200 shadow-md hover:-translate-y-0.5 cursor-pointer"
            >
              Bắt đầu ngay
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-bold text-sm mb-8 animate-fade-in">
            <Sparkles size={16} />
            <span>Nền tảng dành cho Content Creator</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-serif font-bold leading-[1.1] mb-8 tracking-tighter">
            Kết nối tất cả <br />
            <span className="text-primary italic relative">
              trong một link
              <svg className="absolute -bottom-2 left-0 w-full h-3 text-cta/30" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 25 0 50 5 T 100 5" stroke="currentColor" strokeWidth="4" fill="transparent" />
              </svg>
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-text/70 max-w-3xl mx-auto mb-12 leading-relaxed">
            Tạo trang Bio chuyên nghiệp, quản lý affiliate links từ TikTok, Shopee, Lazada và tối ưu doanh thu của bạn chỉ trong vài phút.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/dashboard" 
              className="w-full sm:w-auto bg-primary text-white px-10 py-4 rounded-full text-lg font-bold hover:shadow-xl hover:shadow-primary/20 transition-all duration-300 hover:-translate-y-1 flex items-center justify-center gap-2 group cursor-pointer"
            >
              Bắt đầu miễn phí
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <a 
              href="#showcase" 
              className="w-full sm:w-auto px-10 py-4 rounded-full text-lg font-bold border-2 border-primary/20 hover:border-primary/40 transition-all duration-300 cursor-pointer"
            >
              Xem bản demo
            </a>
          </div>
          
          {/* Hero Image / Mockup */}
          <div className="mt-20 relative max-w-5xl mx-auto">
            <div className="absolute inset-0 bg-primary/5 blur-3xl rounded-full" />
            <div className="relative bg-white p-4 rounded-[2rem] shadow-2xl border border-primary/10 overflow-hidden transform hover:scale-[1.01] transition-transform duration-500">
              <div className="bg-background rounded-[1.5rem] aspect-[16/9] relative flex items-center justify-center overflow-hidden">
                <Image 
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2426" 
                  alt="BioLink Dashboard Preview" 
                  fill
                  className="object-cover opacity-90"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-white/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Mọi thứ bạn cần để phát triển</h2>
            <p className="text-xl text-text/60">Công cụ tối ưu dành riêng cho Affiliate Marketers và Content Creators.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Layout className="text-primary" size={32} />,
                title: "Giao diện tùy biến",
                desc: "Thiết kế trang Bio theo phong cách cá nhân với các theme Minimalist, Elegant, và Playful.",
                badge: "Hot"
              },
              {
                icon: <Search className="text-primary" size={32} />,
                title: "Tìm kiếm thông minh",
                desc: "Tích hợp Meilisearch giúp người theo dõi tìm kiếm sản phẩm nhanh chóng ngay trên trang Bio.",
                badge: "New"
              },
              {
                icon: <Share2 className="text-primary" size={32} />,
                title: "Quản lý Affiliate",
                desc: "Tự động lấy thông tin sản phẩm từ link Shopee, TikTok, Lazada chỉ với 1 click.",
                badge: "Auto"
              }
            ].map((feature, i) => (
              <div key={i} className="group p-8 rounded-[2.5rem] bg-white border border-primary/10 shadow-sm hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 hover:-translate-y-3 cursor-pointer relative overflow-hidden">
                <div className="absolute top-4 right-4 px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                  {feature.badge}
                </div>
                <div className="w-20 h-20 bg-primary/5 rounded-3xl flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-white transition-all duration-500 transform group-hover:rotate-6">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-serif font-bold mb-4">{feature.title}</h3>
                <p className="text-text/60 leading-relaxed text-lg">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Showcase Section */}
      <section id="showcase" className="py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6">Trang Bio chuẩn SEO & UX</h2>
              <p className="text-xl text-text/60 leading-relaxed">
                Được thiết kế để tối ưu hóa trải nghiệm người dùng trên di động, giúp tăng tỷ lệ nhấp chuột vào link affiliate của bạn.
              </p>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full border border-primary/20 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all cursor-pointer">
                <ArrowRight size={24} className="rotate-180" />
              </div>
              <div className="w-12 h-12 rounded-full border border-primary/20 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all cursor-pointer">
                <ArrowRight size={24} />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-[9/16] rounded-[2rem] bg-primary/5 border border-primary/10 overflow-hidden group cursor-pointer relative">
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0">
                  <span className="bg-white text-primary px-6 py-2 rounded-full font-bold shadow-xl">Xem mẫu</span>
                </div>
                <Image 
                  src={`https://images.unsplash.com/photo-${1550000000000 + i}?auto=format&fit=crop&q=80&w=800`}
                  alt={`Template ${i}`}
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof / Stats */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-primary rounded-[3rem] p-12 md:p-20 text-white flex flex-col md:flex-row items-center justify-between gap-12 relative overflow-hidden shadow-2xl shadow-primary/30">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2" />
            
            <div className="relative z-10 text-center md:text-left">
              <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6">Tham gia cộng đồng 10k+ Creators</h2>
              <div className="flex flex-col gap-4">
                {[
                  "Tăng tỷ lệ chuyển đổi affiliate lên 40%",
                  "Tiết kiệm 5h quản lý link mỗi tuần",
                  "Giao diện chuẩn UX tối ưu trên di động"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 justify-center md:justify-start">
                    <CheckCircle2 size={24} className="text-white/80" />
                    <span className="text-lg font-medium text-white/90">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative z-10 flex flex-col gap-6 w-full md:w-auto">
              <Link 
                href="/dashboard" 
                className="bg-white text-primary px-10 py-5 rounded-full text-xl font-bold hover:bg-opacity-90 transition-all duration-200 text-center shadow-lg cursor-pointer"
              >
                Tạo trang ngay
              </Link>
              <p className="text-center text-white/60 text-sm">Không cần thẻ tín dụng • Miễn phí trọn đời</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-primary/10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-2 opacity-50">
            <div className="w-8 h-8 bg-text rounded-lg flex items-center justify-center text-white">
              <Sparkles size={18} />
            </div>
            <span className="text-xl font-serif font-bold">BioLink</span>
          </div>
          <p className="text-text/40 font-medium">© 2026 BioLink App. Made with ❤️ for Creators.</p>
          <div className="flex gap-8 text-sm font-bold text-text/60">
            <a href="#" className="hover:text-primary transition-colors cursor-pointer">Điều khoản</a>
            <a href="#" className="hover:text-primary transition-colors cursor-pointer">Bảo mật</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
