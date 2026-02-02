# Kế hoạch phát triển ứng dụng Bio-Link

Dự án này nhằm xây dựng một ứng dụng web bio-link đa năng với các tính năng quản lý cá nhân, hệ thống danh mục, và tích hợp link affiliate.

## 1. Kiến trúc Technical Stack
- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS.
- **Backend**: tRPC (integrated with Next.js), TypeScript.
- **Database**: PostgreSQL với Prisma ORM.
- **Authentication**: NextAuth.js (GitHub, Google, etc.).
- **Search**: Meilisearch (Product indexing & search).
- **State Management**: React Query (via tRPC) & Zustand (client state).
- **Testing**: Jest, Playwright.
- **Deployment**: Docker, GitHub Actions.

## 2. Các giai đoạn phát triển

### Giai đoạn 1: Khởi tạo và Cấu hình (Thiết lập nền tảng)
- [ ] Khởi tạo dự án Next.js 14 với TypeScript và Tailwind CSS.
- [ ] Thiết lập Prisma và schema PostgreSQL.
- [ ] Cấu hình tRPC cho giao tiếp API.
- [ ] Cấu hình NextAuth.js cho đăng nhập/đăng ký.
- [ ] Cấu hình Docker cho môi trường development.

### Giai đoạn 2: Quản lý Bio (Trang cá nhân)
- [ ] Xây dựng Dashboard cho người dùng quản lý thông tin cá nhân.
- [ ] Implement UI chỉnh sửa Bio: Avatar, Tên, Tiểu sử, Social Links.
- [ ] Tính năng Preview Real-time (Split screen hoặc Mobile mockup).
- [ ] Tùy chỉnh Theme/Color scheme.

### Giai đoạn 3: Hệ thống Category và Sản phẩm
- [ ] CRUD cho Category (Danh mục).
- [ ] Tích hợp `dnd-kit` hoặc `react-beautiful-dnd` cho tính năng kéo thả sắp xếp.
- [ ] CRUD cho Sản phẩm với Affiliate links.
- [ ] Xây dựng Scraper API để tự động lấy thông tin từ Shopee, TikTok Shop, Lazada.

### Giai đoạn 4: Tìm kiếm với Meilisearch
- [ ] Setup Meilisearch instance (Local Docker).
- [ ] Index dữ liệu sản phẩm lên Meilisearch.
- [ ] Xây dựng giao diện tìm kiếm real-time với filter và sort.
- [ ] Implement search suggestions và typo tolerance.

### Giai đoạn 5: Testing và Hoàn thiện
- [ ] Viết Unit tests cho Scraper và logic xử lý dữ liệu.
- [ ] Integration tests cho các procedure tRPC.
- [ ] E2E tests cho luồng người dùng chính (Login -> Edit Bio -> Add Product).
- [ ] Tối ưu hóa performance và responsive UI.
- [ ] Hoàn thiện tài liệu API và hướng dẫn triển khai.

## 3. Cấu trúc thư mục dự kiến
```text
src/
├── app/                  # Next.js App Router
├── components/           # UI Components (shadcn/ui)
├── hooks/                # Custom React Hooks
├── lib/                  # Shared utilities & configurations
├── server/               # tRPC routers & procedures
├── styles/               # Global styles
├── types/                # TypeScript interfaces/types
├── utils/                # Helper functions (scrapers, validators)
prisma/                   # Database schema & migrations
public/                   # Static assets
tests/                    # Test suites
```
