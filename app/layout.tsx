import type { Metadata } from "next";
import { Geist, Playfair_Display } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Disney Adventure 2026–2027 · 가족 여행 일정",
  description: "2026년 12월 30일–2027년 1월 5일 가족 여행 일정, 예약 내역과 준비 목록",
};

export const dynamic = "force-static";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body className={`${geist.variable} ${playfair.variable}`}>{children}</body>
    </html>
  );
}
