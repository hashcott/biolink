"use client";

import Link from "next/link";
import { useState } from "react";
import { Github, Mail, Lock, User, ArrowRight, Sparkles, Loader2, CheckCircle2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { signIn } from "next-auth/react";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isGithubLoading, setIsGithubLoading] = useState(false);
  const [error, setError] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    
    try {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: name,
          },
        },
      });

      if (signUpError) throw signUpError;

      if (data.user) {
        setIsSuccess(true);
        // Tự động đăng nhập sau khi đăng ký thành công
        setTimeout(async () => {
          await signIn("credentials", {
            email,
            password,
            callbackUrl: "/dashboard",
          });
        }, 2000);
      }
    } catch (err: any) {
      setError(err.message || "Đã có lỗi xảy ra");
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

  if (isSuccess) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center p-6">
        <div className="w-full max-w-md text-center animate-in fade-in zoom-in duration-500">
          <div className="bg-white rounded-[3rem] p-12 shadow-2xl border border-primary/10">
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 size={40} />
            </div>
            <h1 className="text-3xl font-serif font-bold mb-4">Đăng ký thành công!</h1>
            <p className="text-text/60 font-medium mb-8">
              Chào mừng {name} đến với BioLink. Đang đưa bạn đến dashboard...
            </p>
            <Loader2 size={32} className="animate-spin text-primary mx-auto" />
          </div>
        </div>
      </main>
    );
  }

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
          <div className="mb-10 text-center">
            <h1 className="text-3xl font-serif font-bold mb-2">
              Tạo tài khoản <span className="text-primary italic relative inline-block">
                mới
                <svg className="absolute -bottom-1 left-0 w-full h-2 text-cta/30" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 25 0 50 5 T 100 5" stroke="currentColor" strokeWidth="4" fill="transparent" />
                </svg>
              </span>
            </h1>
            <p className="text-text/60 font-medium">Bắt đầu hành trình Creator của bạn</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl text-sm font-bold animate-in shake duration-300">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-bold text-text/70 ml-1">Họ và tên</label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-text/30 group-focus-within:text-primary transition-colors" size={20} />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nguyễn Văn A"
                  className="w-full pl-12 pr-4 py-4 bg-background/50 border-2 border-primary/5 rounded-2xl focus:border-primary/20 focus:outline-none transition-all font-medium"
                  required
                />
              </div>
            </div>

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
              <label className="text-sm font-bold text-text/70 ml-1">Mật khẩu</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-text/30 group-focus-within:text-primary transition-colors" size={20} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Tối thiểu 6 ký tự"
                  className="w-full pl-12 pr-4 py-4 bg-background/50 border-2 border-primary/5 rounded-2xl focus:border-primary/20 focus:outline-none transition-all font-medium"
                  required
                  minLength={6}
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
                  Đăng ký ngay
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
            Đã có tài khoản?{" "}
            <Link href="/auth/login" className="text-primary font-bold hover:underline">
              Đăng nhập
            </Link>
          </p>
        </div>

        <p className="mt-8 text-center text-text/40 text-sm font-medium px-6">
          Bằng cách đăng ký, bạn đồng ý với Điều khoản dịch vụ và Chính sách bảo mật của chúng tôi.
        </p>
      </div>
    </main>
  );
}
