"use client";

import { useEffect } from "react";
import { api } from "@/trpc/client";
import { useBioStore } from "@/hooks/useBioStore";
import { Settings2, User, Sparkles, Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from "lucide-react";

export function BioEditor() {
  const bio = useBioStore();
  const { data: serverBio, isLoading } = api.bio.getMine.useQuery();
  const updateBio = api.bio.update.useMutation({
    onSuccess: () => {
      alert("Đã cập nhật Bio thành công!");
    },
  });

  useEffect(() => {
    if (serverBio) {
      bio.setBio({
        id: serverBio.id,
        username: serverBio.username,
        displayName: serverBio.displayName ?? "",
        description: serverBio.description ?? "",
        avatarUrl: serverBio.avatarUrl ?? "",
        theme: serverBio.theme,
        socials: (serverBio as any).socials ?? {},
        contact: (serverBio as any).contact ?? {},
      });
    }
  }, [serverBio]);

  if (isLoading) return <div>Đang tải...</div>;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateBio.mutate({
      username: bio.username,
      displayName: bio.displayName,
      description: bio.description,
      avatarUrl: bio.avatarUrl,
      theme: bio.theme,
      socials: bio.socials,
      contact: bio.contact,
    });
  };

  const updateSocial = (key: string, value: string) => {
    bio.setBio({
      socials: { ...bio.socials, [key]: value },
    });
  };

  const updateContact = (key: string, value: string) => {
    bio.setBio({
      contact: { ...bio.contact, [key]: value },
    });
  };

  return (
    <div className="bg-white">
      <h2 className="text-3xl font-serif font-bold mb-10 text-text flex items-center gap-3">
        <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
          <Settings2 size={24} />
        </div>
        Thông tin cá nhân
      </h2>
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Info */}
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="block text-sm font-bold text-text/60 uppercase tracking-widest ml-1">
                Username (@)
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-text/40 group-focus-within:text-primary transition-colors">
                  <span className="font-bold">@</span>
                </div>
                <input
                  type="text"
                  value={bio.username}
                  onChange={(e) => bio.setBio({ username: e.target.value })}
                  className="w-full pl-10 pr-4 py-4 bg-background/50 border-2 border-primary/5 rounded-[1.5rem] focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all font-medium text-text"
                  placeholder="yourname"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-bold text-text/60 uppercase tracking-widest ml-1">
                Tên hiển thị
              </label>
              <input
                type="text"
                value={bio.displayName}
                onChange={(e) => bio.setBio({ displayName: e.target.value })}
                className="w-full px-5 py-4 bg-background/50 border-2 border-primary/5 rounded-[1.5rem] focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all font-medium text-text"
                placeholder="Tên của bạn"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-bold text-text/60 uppercase tracking-widest ml-1">
              Tiểu sử
            </label>
            <textarea
              value={bio.description}
              onChange={(e) => bio.setBio({ description: e.target.value })}
              className="w-full px-5 py-4 bg-background/50 border-2 border-primary/5 rounded-[1.5rem] focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none h-40 transition-all resize-none font-medium text-text leading-relaxed"
              placeholder="Giới thiệu ngắn về bản thân..."
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-bold text-text/60 uppercase tracking-widest ml-1">
              Avatar URL
            </label>
            <div className="flex gap-4">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex-shrink-0 flex items-center justify-center overflow-hidden border-2 border-primary/5">
                {bio.avatarUrl ? (
                  <img src={bio.avatarUrl} alt="Avatar Preview" className="w-full h-full object-cover" />
                ) : (
                  <User size={32} className="text-primary/40" />
                )}
              </div>
              <input
                type="text"
                value={bio.avatarUrl}
                onChange={(e) => bio.setBio({ avatarUrl: e.target.value })}
                className="flex-1 px-5 py-4 bg-background/50 border-2 border-primary/5 rounded-[1.5rem] focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all font-medium text-text"
                placeholder="https://example.com/avatar.jpg"
              />
            </div>
          </div>
        </div>

        {/* Social Accounts */}
        <div className="pt-8 border-t-2 border-primary/5">
          <h3 className="text-xl font-serif font-bold mb-6 text-text flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
              <Facebook size={18} />
            </div>
            Mạng xã hội
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-bold text-text/60 uppercase tracking-widest ml-1">Facebook URL</label>
              <div className="relative group">
                <Facebook className="absolute left-4 top-1/2 -translate-y-1/2 text-text/30 group-focus-within:text-blue-600 transition-colors" size={20} />
                <input
                  type="text"
                  value={bio.socials?.facebook || ""}
                  onChange={(e) => updateSocial("facebook", e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-background/50 border-2 border-primary/5 rounded-[1.5rem] focus:bg-white focus:border-blue-500/20 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all font-medium text-text"
                  placeholder="https://facebook.com/..."
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-bold text-text/60 uppercase tracking-widest ml-1">Instagram URL</label>
              <div className="relative group">
                <Instagram className="absolute left-4 top-1/2 -translate-y-1/2 text-text/30 group-focus-within:text-pink-600 transition-colors" size={20} />
                <input
                  type="text"
                  value={bio.socials?.instagram || ""}
                  onChange={(e) => updateSocial("instagram", e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-background/50 border-2 border-primary/5 rounded-[1.5rem] focus:bg-white focus:border-pink-500/20 focus:ring-4 focus:ring-pink-500/10 outline-none transition-all font-medium text-text"
                  placeholder="https://instagram.com/..."
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-bold text-text/60 uppercase tracking-widest ml-1">TikTok URL</label>
              <div className="relative group">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text/30 group-focus-within:text-black font-bold text-lg transition-colors">T</span>
                <input
                  type="text"
                  value={bio.socials?.tiktok || ""}
                  onChange={(e) => updateSocial("tiktok", e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-background/50 border-2 border-primary/5 rounded-[1.5rem] focus:bg-white focus:border-black/10 focus:ring-4 focus:ring-black/5 outline-none transition-all font-medium text-text"
                  placeholder="https://tiktok.com/..."
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-bold text-text/60 uppercase tracking-widest ml-1">YouTube URL</label>
              <div className="relative group">
                <Youtube className="absolute left-4 top-1/2 -translate-y-1/2 text-text/30 group-focus-within:text-red-600 transition-colors" size={20} />
                <input
                  type="text"
                  value={bio.socials?.youtube || ""}
                  onChange={(e) => updateSocial("youtube", e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-background/50 border-2 border-primary/5 rounded-[1.5rem] focus:bg-white focus:border-red-500/20 focus:ring-4 focus:ring-red-500/10 outline-none transition-all font-medium text-text"
                  placeholder="https://youtube.com/..."
                />
              </div>
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="pt-8 border-t-2 border-primary/5">
          <h3 className="text-xl font-serif font-bold mb-6 text-text flex items-center gap-2">
            <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center text-green-600">
              <Phone size={18} />
            </div>
            Thông tin liên hệ
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-bold text-text/60 uppercase tracking-widest ml-1">Email liên hệ</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-text/30 group-focus-within:text-green-600 transition-colors" size={20} />
                <input
                  type="email"
                  value={bio.contact?.email || ""}
                  onChange={(e) => updateContact("email", e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-background/50 border-2 border-primary/5 rounded-[1.5rem] focus:bg-white focus:border-green-500/20 focus:ring-4 focus:ring-green-500/10 outline-none transition-all font-medium text-text"
                  placeholder="contact@example.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-bold text-text/60 uppercase tracking-widest ml-1">Số điện thoại</label>
              <div className="relative group">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-text/30 group-focus-within:text-green-600 transition-colors" size={20} />
                <input
                  type="tel"
                  value={bio.contact?.phone || ""}
                  onChange={(e) => updateContact("phone", e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-background/50 border-2 border-primary/5 rounded-[1.5rem] focus:bg-white focus:border-green-500/20 focus:ring-4 focus:ring-green-500/10 outline-none transition-all font-medium text-text"
                  placeholder="0912345678"
                />
              </div>
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="block text-sm font-bold text-text/60 uppercase tracking-widest ml-1">Địa chỉ</label>
              <div className="relative group">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-text/30 group-focus-within:text-green-600 transition-colors" size={20} />
                <input
                  type="text"
                  value={bio.contact?.address || ""}
                  onChange={(e) => updateContact("address", e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-background/50 border-2 border-primary/5 rounded-[1.5rem] focus:bg-white focus:border-green-500/20 focus:ring-4 focus:ring-green-500/10 outline-none transition-all font-medium text-text"
                  placeholder="123 Đường ABC, Quận XYZ, TP.HCM"
                />
              </div>
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={updateBio.isPending}
          className="w-full bg-primary text-white py-5 px-8 rounded-[2rem] hover:bg-primary/90 transition-all shadow-xl shadow-primary/20 hover:shadow-2xl hover:-translate-y-1 disabled:opacity-50 disabled:translate-y-0 font-bold text-xl flex items-center justify-center gap-3 group"
        >
          {updateBio.isPending ? (
            <div className="w-6 h-6 border-3 border-white/20 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              <Sparkles size={24} className="group-hover:rotate-12 transition-transform" />
              Cập nhật ngay
            </>
          )}
        </button>
      </form>
    </div>
  );
}
