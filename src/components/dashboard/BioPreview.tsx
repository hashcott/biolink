"use client";

import { useBioStore } from "@/hooks/useBioStore";
import { api } from "@/trpc/client";
import { Search, X, ExternalLink, Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from "lucide-react";
import { useState } from "react";

export function BioPreview() {
  const bio = useBioStore();
  const { data: categories } = api.category.getAll.useQuery();
  const [searchQuery, setSearchQuery] = useState("");
  const { data: searchResults, isLoading: isSearching } = api.search.products.useQuery(
    { query: searchQuery, filter: bio.id ? `bioId = ${bio.id}` : undefined },
    { enabled: searchQuery.length > 0 }
  );

  const socials = bio.socials || {};
  const contact = bio.contact || {};

  return (
    <div className="mx-auto w-[320px] h-[640px] border-[12px] border-pink-900 rounded-[48px] bg-white overflow-hidden shadow-2xl relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-pink-900 rounded-b-2xl z-10"></div>
      
      <div className="h-full overflow-y-auto p-6 pt-12 bg-gradient-to-b from-pink-50 to-white custom-scrollbar">
        <div className="text-center mb-6">
            <div className="w-24 h-24 mx-auto rounded-full overflow-hidden border-4 border-white shadow-md bg-pink-100 mb-4">
              {bio.avatarUrl ? (
                <img
                  src={bio.avatarUrl}
                  alt={bio.displayName}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-pink-300 font-bold text-xs uppercase tracking-wider">
                  Avatar
                </div>
              )}
            </div>
            
            <h1 className="text-xl font-bold text-pink-900 mb-1">
              {bio.displayName || "Tên của bạn"}
            </h1>
            <p className="text-sm text-pink-500 mb-4 font-medium">
              @{bio.username || "username"}
            </p>
            
            <p className="text-pink-800 text-sm mb-6 leading-relaxed font-medium">
              {bio.description || "Chưa có tiểu sử"}
            </p>

            {/* Social Icons */}
            <div className="flex items-center justify-center gap-3 mb-6 flex-wrap">
              {socials.facebook && (
                <div className="p-2 bg-white text-blue-600 rounded-xl shadow-sm border border-pink-100">
                  <Facebook size={16} />
                </div>
              )}
              {socials.instagram && (
                <div className="p-2 bg-white text-pink-600 rounded-xl shadow-sm border border-pink-100">
                  <Instagram size={16} />
                </div>
              )}
              {socials.tiktok && (
                <div className="p-2 bg-white text-black rounded-xl shadow-sm border border-pink-100 font-bold text-xs flex items-center justify-center w-[34px] h-[34px]">
                  T
                </div>
              )}
              {socials.youtube && (
                <div className="p-2 bg-white text-red-600 rounded-xl shadow-sm border border-pink-100">
                  <Youtube size={16} />
                </div>
              )}
            </div>

            {/* Contact Info */}
            {(contact.email || contact.phone || contact.address) && (
              <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-pink-700 mb-6 bg-pink-50/50 py-2 px-3 rounded-xl border border-pink-100/50">
                {contact.email && (
                  <div className="flex items-center gap-1">
                    <Mail size={12} />
                    <span className="max-w-[100px] truncate">{contact.email}</span>
                  </div>
                )}
                {contact.phone && (
                  <div className="flex items-center gap-1">
                    <Phone size={12} />
                    <span>{contact.phone}</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Search Bar */}
          <div className="relative mb-8">
            <div className="relative">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-pink-400"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm sản phẩm..."
                className="w-full pl-10 pr-10 py-2 bg-white border border-pink-100 rounded-full text-sm focus:ring-2 focus:ring-pink-500 focus:border-pink-500 outline-none shadow-sm transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-pink-400 hover:text-pink-600"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            {/* Search Results Overlay */}
            {searchQuery && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-pink-50 z-20 max-h-[300px] overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-200">
                {isSearching ? (
                  <div className="p-4 text-center text-sm text-pink-400">Đang tìm...</div>
                ) : searchResults?.hits.length === 0 ? (
                  <div className="p-4 text-center text-sm text-pink-400">Không tìm thấy sản phẩm</div>
                ) : (
                  <div className="p-2 space-y-1">
                    {searchResults?.hits.map((hit: any) => (
                      <a
                        key={hit.id}
                        href={hit.affiliateLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-2 hover:bg-pink-50 rounded-xl transition-colors group"
                      >
                        {hit.imageUrl ? (
                          <img src={hit.imageUrl} alt={hit.name} className="w-10 h-10 rounded-lg object-cover bg-pink-100" />
                        ) : (
                          <div className="w-10 h-10 rounded-lg bg-pink-100 flex items-center justify-center text-pink-300">
                            <Search size={16} />
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-bold text-pink-900 truncate">{hit.name}</p>
                          <p className="text-xs text-pink-500">{hit.platform}</p>
                        </div>
                        <ExternalLink size={14} className="text-pink-300 group-hover:text-pink-600" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
          
          <div className="space-y-6">
            {categories?.map((category) => (
              <div key={category.id} className="space-y-3">
                <h3 className="text-xs font-bold text-pink-400 uppercase tracking-widest px-2">
                  {category.name}
                </h3>
                <div className="space-y-3">
                  {category.products.map((product) => (
                    <a
                      key={product.id}
                      href={product.affiliateLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 bg-white border border-pink-100 rounded-2xl shadow-sm hover:scale-[1.02] transition-transform cursor-pointer group"
                    >
                      {product.imageUrl && (
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          className="w-12 h-12 rounded-xl object-cover border border-pink-50"
                        />
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-pink-900 truncate group-hover:text-pink-600 transition-colors">
                          {product.name}
                        </p>
                        <p className="text-xs text-pink-500 font-medium">
                          {product.platform}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            ))}

            {categories?.length === 0 && (
              <div className="text-center py-12 px-4 border-2 border-dashed border-pink-100 rounded-3xl">
                <p className="text-pink-300 text-sm font-medium">
                  Chưa có sản phẩm nào được hiển thị
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
  );
}
