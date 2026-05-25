import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "重庆叁视漫科技有限责任公司｜AI 漫剧内容生产商",
  description: "重庆叁视漫科技有限责任公司专注 AI 漫剧内容生产，覆盖 2D 漫剧、3D 漫剧、仿真人微漫剧与微短剧制作。",
  keywords: ["AI 漫剧", "2D 漫剧", "3D 漫剧", "仿真人微漫剧", "微短剧制作", "游戏PV", "广告短片"],
  openGraph: {
    title: "叁视漫科技 — 用 AI 点亮故事，用精品连接观众",
    description: "专注 AI 漫剧内容生产，覆盖 2D、3D、仿真人、解说漫、游戏 PV、广告六大形态，致力于打造高品质数字化视听作品。",
    siteName: "重庆叁视漫科技有限责任公司",
    locale: "zh_CN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "叁视漫科技 — AI 漫剧内容生产商",
    description: "专注 AI 漫剧内容生产，覆盖六大内容形态，打造高品质数字化视听作品。",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={`${geistSans.variable} ${geistMono.variable} scroll-smooth`}>
      <body>{children}</body>
    </html>
  );
}
