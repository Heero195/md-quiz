export const SAMPLE_QUIZ_MD = `# Kiểm tra kiến thức Next.js & React

## Câu 1: Trong Next.js App Router, mặc định các component nằm trong thư mục \`app/\` là gì?
- [ ] Client Component
- [x] Server Component
- [ ] Web Worker
- [ ] Static HTML thuần
> Giải thích: Từ Next.js 13+, mọi component trong thư mục app/ mặc định là React Server Component (RSC). Muốn dùng state hoặc hook trình duyệt cần thêm chỉ thị "use client".

## Câu 2: Hook nào trong React dùng để lưu trữ giá trị có thể thay đổi giữa các lần render mà KHÔNG kích hoạt re-render?
- [ ] useState
- [ ] useEffect
- [x] useRef
- [ ] useMemo
> Giải thích: Thay đổi giá trị của ref.current không làm component render lại, rất phù hợp để tham chiếu DOM hoặc lưu timer ID.

## Câu 3: Khi deploy Next.js lên Vercel, thư mục chứa API routes trong App Router nằm ở đâu?
- [ ] pages/backend/
- [x] app/api/**/route.ts
- [ ] src/server/endpoints/
- [ ] public/api/
> Giải thích: Next.js App Router sử dụng quy ước file route.ts (hoặc route.js) bên trong thư mục app/api/ để tạo Serverless / Edge API handlers.

## Câu 4: HTTP Status Code nào thường dùng khi dữ liệu đầu vào client gửi lên không hợp lệ?
- [ ] 200 OK
- [ ] 301 Moved Permanently
- [x] 400 Bad Request
- [ ] 502 Bad Gateway
> Giải thích: Mã 400 Bad Request báo hiệu server không thể xử lý yêu cầu do lỗi cú pháp hoặc dữ liệu không hợp lệ từ phía client.

## Câu 5: Lợi ích chính của Tailwind CSS là gì?
- [ ] Tự động tạo database PostgreSQL
- [x] Viết giao diện nhanh bằng các utility class có sẵn, tự động loại bỏ CSS dư thừa khi build
- [ ] Thay thế hoàn toàn TypeScript
- [ ] Bắt buộc phải viết file CSS riêng cho từng component
> Giải thích: Tailwind CSS cung cấp các utility class nguyên tử và tự động tree-shake chỉ giữ lại những class thực sự được dùng trong bản build production.
`;

export const SAMPLE_NOTES_MD = `# Ghi chú Kiến trúc Web & Cloud

- **Serverless Function**: Mô hình thực thi code theo từng request mà không cần tự quản lý hay duy trì server chạy 24/7.
- **Edge Network**: Mạng lưới máy chủ phân tán toàn cầu giúp phục vụ nội dung từ vị trí địa lý gần người dùng nhất.
- **SSR (Server-Side Rendering)**: Kỹ thuật render HTML hoàn chỉnh trên máy chủ cho mỗi request trước khi gửi về trình duyệt.
- **SSG (Static Site Generation)**: Kỹ thuật tạo sẵn toàn bộ trang HTML tại thời điểm build để đạt tốc độ tải tối đa qua CDN.
- **ISR (Incremental Static Regeneration)**: Cơ chế cho phép cập nhật lại các trang tĩnh theo chu kỳ hoặc theo yêu cầu mà không cần build lại toàn bộ ứng dụng.
- **Hydration**: Quá trình React gắn các event listener và trạng thái tương tác vào cấu trúc HTML tĩnh được render từ server.
- **Rate Limiting**: Kỹ thuật giới hạn số lượng request từ một client trong khoảng thời gian nhất định để chống lạm dụng và tấn công DDoS.
`;
