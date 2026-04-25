# BÁO CÁO THỰC HÀNH: XÂY DỰNG HỆ THỐNG BLOG CMS
**Sinh viên thực hiện:** Phạm Tống Thái Nhân
**Link GitHub Repo:** [https://github.com/PhamTongThaiNhan/CNMTPTM](https://github.com/PhamTongThaiNhan/CNMTPTM)

---

## PHẦN 1: TỔNG QUAN VỀ CÔNG NGHỆ CỐT LÕI

### 1. Supabase là gì?
Supabase là một nền tảng Backend-as-a-Service (BaaS) mã nguồn mở, được xây dựng dựa trên cơ sở dữ liệu PostgreSQL mạnh mẽ. Nó cung cấp sẵn các dịch vụ backend cần thiết để phát triển ứng dụng nhanh chóng:
- **Database (PostgreSQL):** Lưu trữ dữ liệu với khả năng mở rộng cao.
- **Authentication:** Quản lý người dùng, hỗ trợ đăng nhập qua Email/Password và các bên thứ ba (OAuth như GitHub, Google).
- **Row Level Security (RLS):** Tính năng bảo mật cấp độ dòng của PostgreSQL, cho phép thiết lập quyền truy cập dữ liệu cực kỳ an toàn mà không cần viết logic ở Backend Server.
- **Realtime:** Lắng nghe và đẩy các thay đổi từ database (INSERT, UPDATE, DELETE) xuống client theo thời gian thực qua WebSockets.

### 2. Next.js là gì?
Next.js là một framework mạnh mẽ dành cho React, giúp xây dựng các ứng dụng web tối ưu hóa hiệu suất và SEO. Trong dự án này, ứng dụng sử dụng cơ chế **App Router** mới nhất của Next.js với các tính năng:
- **Server Components:** Render HTML ngay tại Server, giúp giảm tải JavaScript gửi xuống Client, tăng tốc độ tải trang.
- **Server Actions:** Xử lý các thao tác form (như gửi bình luận, lưu bài viết) trực tiếp ở server một cách an toàn.
- **Middleware:** Kiểm tra session của người dùng trước khi họ truy cập vào các trang được bảo vệ (Protected Routes như `/dashboard`), điều hướng kịp thời nếu chưa đăng nhập.

---

## PHẦN 2: CÁC BƯỚC THỰC HIỆN VÀ KẾT QUẢ ĐẠT ĐƯỢC

### Bước 1: Khởi tạo dự án và kết nối Database
- **Thực hiện:** Cài đặt Next.js, cấu hình file `.env.local` chứa `NEXT_PUBLIC_SUPABASE_URL` và `ANON_KEY`. Cài đặt thư viện `@supabase/ssr` và `@supabase/supabase-js`.
- **Hình ảnh minh họa:**
*(Bạn chụp ảnh màn hình terminal chạy `npm run dev` thành công hoặc trang chủ hiển thị chữ "Supabase connection: ✅ Logged in" và dán vào đây)*

### Bước 2: Thiết kế Cơ sở dữ liệu và bảo mật (RLS)
- **Thực hiện:** 
  - Tạo 3 bảng cốt lõi: `profiles`, `posts`, `comments`. 
  - Xây dựng các Trigger tự động xử lý logic (ví dụ: tự động sinh `slug` từ tiêu đề bài viết, tự tạo `profile` khi có User mới đăng ký).
  - Áp dụng Row Level Security (RLS) để đảm bảo: Người vãng lai chỉ xem được bài đã publish; Tác giả có toàn quyền sửa/xóa bài của chính mình.
- **Hình ảnh minh họa:**
*(Bạn chụp ảnh bảng cấu hình Tables hoặc giao diện SQL Editor chạy thành công lệnh trên Supabase Dashboard và dán vào đây)*

### Bước 3: Xây dựng tính năng Authentication
- **Thực hiện:** 
  - Tạo luồng Đăng ký / Đăng nhập cơ bản bằng Email.
  - Cấu hình OAuth cho phép người dùng đăng nhập nhanh bằng tài khoản GitHub thông qua trang Developer Settings của GitHub.
  - Xây dựng file Middleware bảo vệ route `/dashboard`.
- **Hình ảnh minh họa:**
*(Bạn chụp ảnh giao diện trang Đăng nhập có nút GitHub, hoặc ảnh cấu hình OAuth trên trang GitHub Developer và dán vào đây)*

### Bước 4: Chức năng quản lý bài viết (CRUD Operations)
- **Thực hiện:** Xây dựng trang Dashboard cho phép Tác giả quản lý toàn bộ bài viết của mình. Gồm các chức năng:
  - Xem danh sách bài viết (READ).
  - Soạn thảo bài viết mới hỗ trợ Markdown (CREATE).
  - Cập nhật thông tin bài đăng nháp (UPDATE).
  - Xóa bài viết (DELETE).
- **Hình ảnh minh họa:**
*(Bạn chụp ảnh giao diện trang Dashboard thống kê danh sách bài viết hoặc màn hình Form soạn thảo và dán vào đây)*

### Bước 5: Tính năng Bình luận và Tìm kiếm (Nâng cao)
- **Thực hiện:** 
  - Khai báo Full-text Search index (GIN) và tạo function `search_posts` trong PostgreSQL để tìm kiếm nội dung cực nhanh.
  - Hiển thị danh sách bình luận trên từng bài viết.
  - Kích hoạt tính năng **Replication** trên Supabase để áp dụng Realtime cho bảng `comments`, giúp các bình luận mới nảy lên tức thì mà không cần F5 trình duyệt.
- **Hình ảnh minh họa:**
*(Bạn chụp ảnh giao diện trang tìm kiếm đang tìm một từ khóa, hoặc ảnh chi tiết một bài viết có phần bình luận ở dưới cùng và dán vào đây)*

---
**TỔNG KẾT:** Hệ thống đã vận hành hoàn hảo, đáp ứng được mô hình của một nền tảng Blog hiện đại, an toàn và tối ưu hiệu suất.
