# Render Free dự phòng

`render.yaml` mô tả một Docker web service Free phục vụ SPA và Express cùng origin. Chỉ sử dụng cấu hình này nếu cần chuyển host và đã được duyệt. Dùng PostgreSQL bên ngoài đã chuẩn bị sẵn. Runtime khởi động bằng `npm start` và chỉ kiểm tra kết nối qua `/healthz`.

Đặt `DATABASE_URL`, `BETTER_AUTH_SECRET`, `APP_URL`, `BETTER_AUTH_URL` và `GEMINI_API_KEY` riêng trong Render. Hai URL phải trùng origin HTTPS thực tế. Nếu chuyển cùng tên miền và database, dùng secret xác thực hiện có để duy trì các phiên hợp lệ. Với database mới được duyệt, chạy `npm run db:setup` từ môi trường quản trị trước khi triển khai.

Free web service có thể ngủ khi không có request và filesystem là tạm thời. Kiểm tra hạn mức tài khoản Render trước khi dùng. Hạn mức Gemini và chi phí Google tách riêng khỏi Render.
