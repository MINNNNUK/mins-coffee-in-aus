import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const notoSansKR = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Min's Coffee in Aus",
  description: "호주 워홀 & 카페 취업 가이드 — Min의 진짜 경험을 나눕니다",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${notoSansKR.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-amber-50 font-[family-name:var(--font-noto-sans-kr)]">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
