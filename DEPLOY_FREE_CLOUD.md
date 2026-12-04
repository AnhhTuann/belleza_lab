# Belleza Lab trên Vercel và Neon

Vercel phục vụ SPA React/Vite và Express Function cùng origin. PostgreSQL nằm trong dự án Neon `belleza-lab`, database `belleza`. Render là phương án dự phòng được mô tả trong [DEPLOY_NO_VPS.md](DEPLOY_NO_VPS.md).

## Cấu hình môi trường

- `DATABASE_URL` dùng URL PostgreSQL pooled có TLS, trỏ đúng database `belleza`.
- `BETTER_AUTH_SECRET` là secret ổn định dài ít nhất 32 ký tự. Giữ secret hiện có khi cần duy trì phiên đăng nhập.
- `APP_URL` và `BETTER_AUTH_URL` dùng origin HTTPS chính xác. Với tên miền chính thức, đặt cả hai thành `https://bellezalab.duckdns.org`.
- `BETTER_AUTH_TRUSTED_ORIGINS` liệt kê các origin HTTPS bổ sung đã duyệt, phân cách bằng dấu phẩy. Chỉ thêm hostname kiểm tra trong thời gian cần thiết.
- `DB_POOL_SIZE=2` giới hạn số kết nối mỗi Function instance.
- `GEMINI_API_KEY` là biến server. Xác nhận project Google sử dụng Free Tier trước khi bật Gemini.
- `AI_MONTHLY_BUDGET_USD` kiểm soát chi phí ước tính trong ứng dụng. Hạn mức mỗi tài khoản là 3 lần phân tích và 10 tin nhắn chat mỗi ngày. Google áp dụng hạn mức và tính phí riêng.

`vercel.json` dùng `npm ci --include=dev` để cài Vite ngay cả khi `NODE_ENV=production`. Runtime không chạy DDL. Nếu cần cấp schema cho một database mới đã được duyệt, chạy `npm run db:setup` bên ngoài runtime bằng thông tin kết nối của database đó. Database hiện có đã có các bảng Better Auth và AI. Biến `BELLEZA_SCHEMA_BOOTSTRAP` không còn được đọc.

## Chuyển tên miền sang production

1. Trong Vercel, kiểm tra Git Production Branch là `main` và cấu hình Production theo danh sách trên, giữ nguyên secret đang dùng cho phiên đăng nhập trên tên miền hiện tại.
2. Sau khi được duyệt triển khai, xác nhận deployment Production đúng SHA của `main` và được xây dựng với bộ biến Production. Dùng hostname kiểm tra được tin cậy để kiểm tra `/api/health`, favicon, SPA refresh, đăng ký, đăng nhập, đăng xuất, phiên và quyền truy cập API. Dùng PostgreSQL cô lập và Gemini giả lập để kiểm tra luồng AI và hạn mức.
3. Trong Settings → Domains → `bellezalab.duckdns.org`, đổi môi trường gắn tên miền từ nhánh Preview `deploy/vercel-fullstack-free-20261123` sang Production. Giữ DNS hiện tại nếu Vercel vẫn xác thực được bản ghi.
4. Kiểm tra HTTPS, canonical URL, tài nguyên tĩnh, API health và phiên trên tên miền thật. Nếu có lỗi, gắn tên miền lại với nhánh Preview cũ và kiểm tra lại HTTPS cùng API. Giữ deployment cũ trong thời gian xác minh.
