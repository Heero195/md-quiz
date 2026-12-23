import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MDQuiz — Import Markdown, Tạo Trắc Nghiệm",
  description:
    "Import file .md để tạo và làm bài thi trắc nghiệm tức thì. Hỗ trợ parse Markdown chuẩn, tách câu hỏi offline từ ghi chú và AI Generator.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body className="font-sans min-h-screen bg-vercel-grid">
        {children}
      </body>
    </html>
  );
}
