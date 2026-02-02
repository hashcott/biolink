"use client";

import { Search, X, ExternalLink, Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from "lucide-react";
import { useState } from "react";
import { api } from "@/trpc/client";

interface Props {
  bio: any;
}

export function PublicBioView({ bio }: Props) {
  const [searchQuery, setSearchQuery] = useState("");
  const { data: searchResults, isLoading: isSearching } = api.search.products.useQuery(
    { query: searchQuery, filter: `bioId = ${bio.id}` },
    { enabled: searchQuery.length > 0 }
  );

  const socials = bio.socials || {};
  const contact = bio.contact || {};

  return (
    <div className="max-w-md mx-auto px-6 py-12">
      <div className="text-center mb-8">
        <div className="w-24 h-24 mx-auto rounded-full overflow-hidden border-4 border-white shadow-lg bg-pink-100 mb-4">
          {bio.avatarUrl ? (
            <img
              src={bio.avatarUrl}
              alt={bio.displayName}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-pink-300 font-bold text-xl">
              {bio.displayName?.[0] || bio.username?.[0]}
            </div>
          )}
        </div>
        
        <h1 className="text-2xl font-bold text-pink-900 mb-1">
          {bio.displayName || bio.username}
        </h1>
        <p className="text-pink-500 mb-4 font-medium">
          @{bio.username}
        </p>
        
        {bio.description && (
          <p className="text-pink-800 leading-relaxed font-medium mb-6">
            {bio.description}
          </p>
        )}

        {/* Social Icons */}
        <div className="flex items-center justify-center gap-4 mb-6 flex-wrap">
          {socials.facebook && (
            <a href={socials.facebook} target="_blank" rel="noopener noreferrer" className="p-3 bg-white text-blue-600 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all border border-pink-100">
              <Facebook size={20} />
            </a>
          )}
          {socials.instagram && (
            <a href={socials.instagram} target="_blank" rel="noopener noreferrer" className="p-3 bg-white text-pink-600 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all border border-pink-100">
              <Instagram size={20} />
            </a>
          )}
          {socials.tiktok && (
            <a href={socials.tiktok} target="_blank" rel="noopener noreferrer" className="p-3 bg-white text-black rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all border border-pink-100 font-bold text-lg flex items-center justify-center w-[46px] h-[46px]">
              T
            </a>
          )}
          {socials.youtube && (
            <a href={socials.youtube} target="_blank" rel="noopener noreferrer" className="p-3 bg-white text-red-600 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all border border-pink-100">
              <Youtube size={20} />
            </a>
          )}
        </div>

        {/* Contact Info */}
        {(contact.email || contact.phone || contact.address) && (
          <div className="flex flex-wrap items-center justify-center gap-3 text-sm font-medium text-pink-700 mb-6 bg-pink-50/50 py-3 px-4 rounded-2xl border border-pink-100/50">
            {contact.email && (
              <a href={`mailto:${contact.email}`} className="flex items-center gap-1.5 hover:text-pink-900 transition-colors">
                <Mail size={14} />
                <span>{contact.email}</span>
              </a>
            )}
            {contact.phone && (
              <a href={`tel:${contact.phone}`} className="flex items-center gap-1.5 hover:text-pink-900 transition-colors">
                <Phone size={14} />
                <span>{contact.phone}</span>
              </a>
            )}
            {contact.address && (
              <div className="flex items-center gap-1.5 w-full justify-center">
                <MapPin size={14} />
                <span>{contact.address}</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Search Bar */}
      <div className="relative mb-10">
        <div className="relative group">
          <Search
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-pink-400 group-focus-within:text-pink-600 transition-colors"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm kiếm sản phẩm..."
            className="w-full pl-12 pr-12 py-3 bg-white border border-pink-100 rounded-2xl focus:ring-4 focus:ring-pink-500/10 focus:border-pink-500 outline-none shadow-sm transition-all text-pink-900 placeholder:text-pink-300"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-pink-400 hover:text-pink-600 transition-colors"
            >
              <X size={20} />
            </button>
          )}
        </div>

        {/* Search Results Overlay */}
        {searchQuery && (
          <div className="absolute top-full left-0 right-0 mt-3 bg-white rounded-3xl shadow-2xl border border-pink-50 z-20 max-h-[400px] overflow-y-auto animate-in fade-in slide-in-from-top-4 duration-300">
            {isSearching ? (
              <div className="p-8 text-center text-pink-400 font-medium">Đang tìm kiếm...</div>
            ) : searchResults?.hits.length === 0 ? (
              <div className="p-8 text-center text-pink-400 font-medium">Không tìm thấy sản phẩm nào</div>
            ) : (
              <div className="p-3 space-y-2">
                {searchResults?.hits.map((hit: any) => (
                  <a
                    key={hit.id}
                    href={hit.affiliateLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-3 hover:bg-pink-50 rounded-2xl transition-all group"
                  >
                    {hit.imageUrl ? (
                      <img src={hit.imageUrl} alt={hit.name} className="w-14 h-14 rounded-xl object-cover bg-pink-100 border border-pink-50" />
                    ) : (
                      <div className="w-14 h-14 rounded-xl bg-pink-100 flex items-center justify-center text-pink-300">
                        <Search size={20} />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-pink-900 truncate group-hover:text-pink-600 transition-colors">{hit.name}</p>
                      <p className="text-sm text-pink-500 font-medium">{hit.platform}</p>
                      {hit.price && <p className="text-sm font-bold text-pink-600 mt-0.5">{hit.price.toLocaleString('vi-VN')}đ</p>}
                    </div>
                    <div className="p-2 rounded-full bg-pink-50 text-pink-400 group-hover:bg-pink-600 group-hover:text-white transition-all">
                      <ExternalLink size={16} />
                    </div>
                  </a>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
      
      <div className="space-y-10">
        {bio.categories.map((category: any) => (
          <div key={category.id} className="space-y-4">
            <div className="flex items-center gap-3 px-2">
              <div className="h-1 w-8 bg-pink-200 rounded-full" />
              <h3 className="text-sm font-black text-pink-400 uppercase tracking-[0.2em]">
                {category.name}
              </h3>
            </div>
            <div className="grid gap-4">
              {category.products.map((product: any) => (
                <a
                  key={product.id}
                  href={product.affiliateLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-white border border-pink-100 rounded-3xl shadow-sm hover:shadow-md hover:scale-[1.01] transition-all cursor-pointer group relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-1 h-full bg-pink-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  {product.imageUrl && (
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-16 h-16 rounded-2xl object-cover border border-pink-50 shadow-sm"
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-lg font-bold text-pink-900 truncate group-hover:text-pink-600 transition-colors mb-0.5">
                      {product.name}
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold px-2 py-0.5 bg-pink-50 text-pink-500 rounded-full uppercase tracking-wider">
                        {product.platform}
                      </span>
                      {product.price && (
                        <span className="text-sm font-bold text-pink-600">
                          {product.price.toLocaleString('vi-VN')}đ
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="p-3 rounded-2xl bg-pink-50 text-pink-400 group-hover:bg-pink-600 group-hover:text-white transition-all shadow-sm">
                    <ExternalLink size={20} />
                  </div>
                </a>
              ))}
            </div>
          </div>
        ))}

        {bio.categories.length === 0 && (
          <div className="text-center py-20 px-6 border-4 border-dashed border-pink-100 rounded-[40px]">
            <p className="text-pink-300 font-bold text-lg">
              Trang này chưa có sản phẩm nào
            </p>
          </div>
        )}
      </div>

      <footer className="mt-20 text-center">
        <a 
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-pink-900 text-white rounded-2xl font-bold text-sm shadow-xl hover:scale-105 transition-transform"
        >
          <div className="w-5 h-5 bg-white rounded-md flex items-center justify-center">
            <div className="w-3 h-3 bg-pink-900 rounded-sm" />
          </div>
          Tạo Bio Link của bạn ngay
        </a>
      </footer>
    </div>
  );
}
