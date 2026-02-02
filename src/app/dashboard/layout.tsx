"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, User, FolderTree, LogOut, ExternalLink, Sparkles, Settings, PieChart } from "lucide-react";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import { api } from "@/trpc/client";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: session, status } = useSession();
  const { data: bio } = api.bio.getMine.useQuery();
  const pathname = usePathname();

  if (status === "unauthenticated") {
    redirect("/api/auth/signin");
  }

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  const navItems = [
    { href: "/dashboard", label: "Tổng quan", icon: LayoutDashboard },
    { href: "/dashboard/bio", label: "Trang cá nhân", icon: User },
    { href: "/dashboard/categories", label: "Danh mục & Link", icon: FolderTree },
    { href: "/dashboard/analytics", label: "Thống kê", icon: PieChart },
    { href: "/dashboard/settings", label: "Cài đặt", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-background flex selection:bg-primary/20">
      {/* Background Decorations */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-cta/5 blur-[120px] rounded-full" />
      </div>

      {/* Sidebar */}
      <aside className="w-80 p-6 flex flex-col fixed h-full z-50">
        <div className="bg-white rounded-[2.5rem] flex-1 flex flex-col border border-primary/10 shadow-xl shadow-primary/5 overflow-hidden">
          <div className="p-8 flex items-center gap-3">
            <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary/20 rotate-3 group-hover:rotate-0 transition-transform">
              <Sparkles size={28} />
            </div>
            <span className="text-2xl font-serif font-bold tracking-tight text-text">BioLink</span>
          </div>

          <nav className="flex-1 px-4 space-y-2 mt-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-4 px-6 py-4 rounded-2xl font-bold transition-all duration-300 group ${
                    isActive 
                      ? "bg-primary text-white shadow-xl shadow-primary/20 scale-[1.02]" 
                      : "text-text/60 hover:bg-primary/5 hover:text-primary hover:translate-x-1"
                  }`}
                >
                  <Icon size={22} className={`${isActive ? "scale-110" : "group-hover:scale-110"} transition-transform`} />
                  <span className="text-lg">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="p-6">
            <div className="bg-background rounded-[2rem] p-4 border border-primary/10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center text-primary font-bold text-xl border border-primary/20">
                  {session?.user?.name?.[0] || session?.user?.email?.[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-text truncate">{session?.user?.name || "User"}</p>
                  <p className="text-xs text-text/50 truncate font-medium">{session?.user?.email}</p>
                </div>
              </div>
              <Link
                href="/api/auth/signout"
                className="flex items-center justify-center gap-2 w-full py-3 bg-white text-text/60 hover:text-red-500 rounded-xl text-sm font-bold shadow-sm hover:shadow-md transition-all active:scale-95 border border-primary/5"
              >
                <LogOut size={16} />
                Đăng xuất
              </Link>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 ml-80 flex flex-col relative z-10">
        <header className="h-24 px-10 flex items-center justify-between sticky top-0 z-40 bg-background/80 backdrop-blur-md">
          <div>
            <h1 className="text-3xl font-bold font-serif text-text relative inline-block">
              {navItems.find(item => item.href === pathname)?.label || "Quản lý"}
              <svg className="absolute -bottom-1 left-0 w-full h-2 text-primary/20" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 25 0 50 5 T 100 5" stroke="currentColor" strokeWidth="4" fill="transparent" />
              </svg>
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            <Link
              href={bio?.username ? `/${bio.username}` : "#"}
              target="_blank"
              className={`flex items-center gap-2 px-6 py-3 bg-white text-primary border-2 border-primary/10 rounded-full text-sm font-bold hover:border-primary/30 hover:shadow-lg transition-all active:scale-95 ${!bio?.username ? 'opacity-50 pointer-events-none' : ''}`}
            >
              <ExternalLink size={18} />
              Xem Bio của bạn
            </Link>
            <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/20 cursor-pointer hover:scale-105 transition-transform">
              <User size={24} />
            </div>
          </div>
        </header>
        
        <main className="p-10 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
