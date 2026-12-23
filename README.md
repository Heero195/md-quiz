# MDQuiz — Import Markdown, Tạo Trắc Nghiệm (Next.js + Vercel)

Ứng dụng web phong cách Vercel cho phép import file `.md` để tạo và làm bài thi trắc nghiệm.

## Tính năng chính

1. **Theo mẫu Markdown (Offline, miễn phí 100%)**:
   - Hỗ trợ cú pháp checkbox (`- [x]`, `- [ ]`) hoặc danh sách chữ cái (`A.`, `B)`, `Đáp án: B`) cùng phần giải thích (`> Giải thích: ...`).
2. **Tách nhanh từ ghi chú (Offline)**:
   - Tự động chuyển file ghi chú dạng `**Khái niệm**: Định nghĩa` hoặc tiêu đề `## Khái niệm` thành câu hỏi trắc nghiệm 4 lựa chọn.
3. **AI Tạo câu hỏi (Gemini / OpenAI-compatible)**:
   - Upload bất kỳ tài liệu `.md` nào để AI tự tạo câu hỏi trắc nghiệm kèm giải thích.
   - Hỗ trợ nhập API Key trực tiếp trên giao diện hoặc cấu hình biến môi trường trên server/Vercel.
4. **Trình làm bài & Xuất `.md`**:
   - Chế độ Chấm ngay / Làm bài thi, Trộn đề, Đồng hồ đếm giờ, Phím tắt (`1-4`, `←/→`), Lưu lịch sử trên trình duyệt, và Xuất ngược ra file `.md`.

## Chạy tại máy (Local)

```bash
npm install
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000).

## Deploy lên Vercel

1. Push toàn bộ thư mục này lên GitHub.
2. Vào [vercel.com](https://vercel.com) → **Add New Project** → Chọn repo.
3. (Tuỳ chọn) Thêm biến môi trường trong **Environment Variables** nếu muốn dùng AI không cần nhập key ở trình duyệt:
   - `GEMINI_API_KEY` (hoặc `OPENAI_API_KEY`)
4. Bấm **Deploy**.
