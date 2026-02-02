"use client";

import { useState } from "react";
import { api } from "@/trpc/client";
import { Plus, Link as LinkIcon, Loader2, Trash2, Pencil } from "lucide-react";
import { Modal } from "../ui/Modal";

interface Props {
  categoryId: string;
}

export function ProductManager({ categoryId }: Props) {
  const utils = api.useUtils();
  const { data: categories } = api.category.getAll.useQuery();
  const category = categories?.find((c) => c.id === categoryId);
  const products = category?.products || [];

  const [isAdding, setIsAdding] = useState(false);
  const [url, setUrl] = useState("");
  const [isScraping, setIsScraping] = useState(false);
  
  // Edit state
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [editForm, setEditForm] = useState({
    name: "",
    description: "",
    price: 0,
    imageUrl: "",
    affiliateLink: "",
  });

  const scrapeMutation = api.product.scrape.useMutation();
  const createMutation = api.product.create.useMutation({
    onSuccess: () => {
      utils.category.getAll.invalidate();
      setIsAdding(false);
      setUrl("");
    },
  });
  const updateMutation = api.product.update.useMutation({
    onSuccess: () => {
      utils.category.getAll.invalidate();
      setEditingProduct(null);
    },
  });
  const deleteMutation = api.product.delete.useMutation({
    onSuccess: () => utils.category.getAll.invalidate(),
  });

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    setIsScraping(true);
    try {
      const scrapedData = await scrapeMutation.mutateAsync({ url });
      await createMutation.mutateAsync({
        categoryId,
        name: scrapedData.name,
        description: scrapedData.description,
        imageUrl: scrapedData.imageUrl,
        affiliateLink: url,
        platform: scrapedData.platform,
        price: scrapedData.price,
      });
    } catch (error) {
      alert("Không thể lấy thông tin sản phẩm. Vui lòng kiểm tra lại link.");
    } finally {
      setIsScraping(false);
    }
  };

  const handleStartEdit = (product: any) => {
    setEditingProduct(product);
    setEditForm({
      name: product.name,
      description: product.description || "",
      price: product.price || 0,
      imageUrl: product.imageUrl || "",
      affiliateLink: product.affiliateLink,
    });
  };

  const handleUpdateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    try {
      await updateMutation.mutateAsync({
        id: editingProduct.id,
        ...editForm,
      });
    } catch (error) {
      alert("Có lỗi xảy ra khi cập nhật sản phẩm.");
    }
  };

  return (
    <div className="space-y-4">
      {products.map((product) => (
        <div
          key={product.id}
          className="bg-background/50 p-4 rounded-2xl border-2 border-primary/5 flex items-center gap-4 group/product hover:bg-white hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all"
        >
          {product.imageUrl && (
            <div className="w-12 h-12 rounded-xl overflow-hidden bg-white border-2 border-primary/5 flex-shrink-0">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          )}
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-bold text-text truncate group-hover/product:text-primary transition-colors">
              {product.name}
            </h4>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-primary/10 text-primary">
                {product.platform}
              </span>
              <p className="text-xs text-text/40 truncate font-medium">
                {product.affiliateLink}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 opacity-0 group-hover/product:opacity-100 transition-all translate-x-2 group-hover:translate-x-0">
            <button
              onClick={() => handleStartEdit(product)}
              className="p-2 text-primary hover:bg-primary/10 rounded-xl transition-colors"
            >
              <Pencil size={16} />
            </button>
            <button
              onClick={() => {
                if (confirm("Xóa sản phẩm này?")) {
                  deleteMutation.mutate({ id: product.id });
                }
              }}
              className="p-2 text-orange-500 hover:bg-orange-50 rounded-xl transition-colors"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      ))}

      {/* Edit Modal */}
      <Modal
        isOpen={!!editingProduct}
        onClose={() => setEditingProduct(null)}
        title="Chỉnh sửa sản phẩm"
      >
        <form onSubmit={handleUpdateProduct} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-text/60 uppercase tracking-widest ml-1">Tên sản phẩm</label>
            <input
              type="text"
              value={editForm.name}
              onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
              className="w-full px-5 py-4 bg-background/50 border-2 border-primary/5 rounded-2xl focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all font-medium text-text"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-text/60 uppercase tracking-widest ml-1">Mô tả</label>
            <textarea
              value={editForm.description}
              onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
              className="w-full px-5 py-4 bg-background/50 border-2 border-primary/5 rounded-2xl focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none min-h-[120px] transition-all resize-none font-medium text-text"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-text/60 uppercase tracking-widest ml-1">Giá</label>
              <input
                type="number"
                value={editForm.price}
                onChange={(e) => setEditForm({ ...editForm, price: Number(e.target.value) })}
                className="w-full px-5 py-4 bg-background/50 border-2 border-primary/5 rounded-2xl focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all font-medium text-text"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-text/60 uppercase tracking-widest ml-1">Hình ảnh (URL)</label>
              <input
                type="text"
                value={editForm.imageUrl}
                onChange={(e) => setEditForm({ ...editForm, imageUrl: e.target.value })}
                className="w-full px-5 py-4 bg-background/50 border-2 border-primary/5 rounded-2xl focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all font-medium text-text"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-text/60 uppercase tracking-widest ml-1">Link Affiliate</label>
            <input
              type="text"
              value={editForm.affiliateLink}
              onChange={(e) => setEditForm({ ...editForm, affiliateLink: e.target.value })}
              className="w-full px-5 py-4 bg-background/50 border-2 border-primary/5 rounded-2xl focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all font-medium text-text"
              required
            />
          </div>
          <div className="flex gap-4 pt-2">
            <button
              type="button"
              onClick={() => setEditingProduct(null)}
              className="flex-1 py-4 bg-background text-text font-bold rounded-2xl hover:bg-primary/5 transition-all"
            >
              Hủy
            </button>
            <button
              type="submit"
              disabled={updateMutation.isPending}
              className="flex-[2] py-4 bg-primary text-white font-bold rounded-2xl hover:bg-primary/90 shadow-xl shadow-primary/20 transition-all disabled:opacity-50"
            >
              {updateMutation.isPending ? "Đang lưu..." : "Cập nhật sản phẩm"}
            </button>
          </div>
        </form>
      </Modal>

      {isAdding ? (
        <form onSubmit={handleAddProduct} className="flex gap-3 animate-in slide-in-from-left-2 duration-300">
          <div className="relative flex-1 group">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/40 group-focus-within:text-primary transition-colors">
              <LinkIcon size={18} />
            </div>
            <input
              autoFocus
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="Dán link Shopee, TikTok, Lazada..."
              className="w-full pl-12 pr-4 py-3 bg-background/50 border-2 border-primary/10 rounded-2xl focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/5 outline-none transition-all font-medium text-sm text-text"
            />
          </div>
          <button
            type="submit"
            disabled={isScraping || !url}
            className="bg-primary text-white px-6 py-3 rounded-2xl text-sm font-bold hover:bg-primary/90 shadow-lg shadow-primary/10 disabled:opacity-50 flex items-center gap-2 transition-all hover:-translate-y-0.5"
          >
            {isScraping ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Đang quét...
              </>
            ) : (
              "Thêm ngay"
            )}
          </button>
          <button
            type="button"
            onClick={() => setIsAdding(false)}
            className="px-4 py-3 text-text/40 hover:text-text font-bold text-sm transition-colors"
          >
            Hủy
          </button>
        </form>
      ) : (
        <button
          onClick={() => setIsAdding(true)}
          className="w-full py-4 border-2 border-dashed border-primary/20 rounded-2xl text-primary/60 hover:text-primary hover:border-primary hover:bg-primary/5 transition-all flex items-center justify-center gap-2 font-bold group"
        >
          <Plus size={20} className="group-hover:rotate-90 transition-transform duration-300" />
          Thêm sản phẩm mới vào mục này
        </button>
      )}
    </div>
  );
}
