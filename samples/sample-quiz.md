# Kiểm tra kiến thức Next.js & React

## Câu 1: Trong Next.js App Router, mặc định các component nằm trong thư mục `app/` là gì?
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
