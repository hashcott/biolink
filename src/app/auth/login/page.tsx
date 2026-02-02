"use client";

import { signIn } from "next-auth/react";
import Link from "next/link";
import { useState } from "react";
import { Github, Mail, Lock, ArrowRight, Sparkles, Loader2 } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isGithubLoading, setIsGithubLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await signIn("credentials", {
        email,
        password,
        callbackUrl: "/dashboard",
      });
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGithubSignIn = async () => {
    setIsGithubLoading(true);
    try {
      await signIn("github", { callbackUrl: "/dashboard" });
    } catch (error) {
      console.error(error);
    } finally {
      setIsGithubLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-background flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 blur-[120px] rounded-full animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cta/5 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: "1s" }} />

      <div className="w-full max-w-md relative animate-in fade-in slide-in-from-bottom-8 duration-700">
        {/* Logo */}
        <div className="flex flex-col items-center mb-10">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white shadow-xl shadow-primary/20 group-hover:rotate-12 transition-transform duration-300">
              <Sparkles size={28} />
            </div>
            <span className="text-3xl font-serif font-bold tracking-tight">BioLink</span>
          </Link>
        </div>

        <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-2xl shadow-primary/5 border border-primary/10 relative overflow-hidden">
          {/* Hand-drawn underline for the heading */}
          <div className="mb-10 text-center">
            <h1 className="text-3xl font-serif font-bold mb-2">
              Chào mừng <span className="text-primary italic relative inline-block">
                trở lại
                <svg className="absolute -bottom-1 left-0 w-full h-2 text-cta/30" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 25 0 50 5 T 100 5" stroke="currentColor" strokeWidth="4" fill="transparent" />
                </svg>
              </span>
            </h1>
            <p className="text-text/60 font-medium">Đăng nhập để quản lý BioLink của bạn</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-bold text-text/70 ml-1">Email</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-text/30 group-focus-within:text-primary transition-colors" size={20} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full pl-12 pr-4 py-4 bg-background/50 border-2 border-primary/5 rounded-2xl focus:border-primary/20 focus:outline-none transition-all font-medium"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="text-sm font-bold text-text/70">Mật khẩu</label>
                <Link href="#" className="text-xs font-bold text-primary hover:underline">Quên mật khẩu?</Link>
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-text/30 group-focus-within:text-primary transition-colors" size={20} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-4 py-4 bg-background/50 border-2 border-primary/5 rounded-2xl focus:border-primary/20 focus:outline-none transition-all font-medium"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-primary text-white py-4 rounded-2xl font-bold text-lg hover:shadow-xl hover:shadow-primary/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2 group disabled:opacity-70"
            >
              {isLoading ? (
                <Loader2 size={20} className="animate-spin" />
              ) : (
                <>
                  Đăng nhập
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="relative my-10">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-primary/10"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-text/40 font-bold uppercase tracking-wider">Hoặc</span>
            </div>
          </div>

          <button
            onClick={handleGithubSignIn}
            disabled={isGithubLoading}
            className="w-full bg-white border-2 border-primary/10 py-4 rounded-2xl font-bold text-lg hover:bg-primary/5 transition-all flex items-center justify-center gap-3 disabled:opacity-70 group"
          >
            {isGithubLoading ? (
              <Loader2 size={20} className="animate-spin" />
            ) : (
              <>
                <Github size={24} className="group-hover:rotate-[360deg] transition-transform duration-500" />
                <span>Tiếp tục với GitHub</span>
              </>
            )}
          </button>

          <p className="mt-10 text-center text-text/60 font-medium">
            Chưa có tài khoản?{" "}
            <Link href="/auth/register" className="text-primary font-bold hover:underline">
              Đăng ký ngay
            </Link>
          </p>
        </div>

        {/* Footer info */}
        <p className="mt-8 text-center text-text/40 text-sm font-medium">
          © 2024 BioLink. All rights reserved.
        </p>
      </div>
    </main>
  );
}
