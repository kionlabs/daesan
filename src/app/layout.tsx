import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AppShell from "@/components/AppShell";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "대산유통 통합 ERP";
const description = "행사 일정과 인력 배정부터 매출·정산까지 한곳에서 관리하는 대산유통 업무 시스템입니다.";
const site = "https://daesan.kionlabs.workers.dev/";
const image = new URL("daesan-share-v2.png", site).href;

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title, description, url: site, siteName: "대산유통", locale: "ko_KR", type: "website",
    images: [{ url: image, width: 1200, height: 630, type: "image/png", alt: title }],
  },
  twitter: { card: "summary_large_image", title, description, images: [image] },
  icons: {
    icon: [{ url: "/favicon-daesan-brand.svg?v=2", type: "image/svg+xml" }],
    shortcut: "/favicon-daesan-brand.svg?v=2",
    apple: "/favicon-daesan-v2.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased bg-gray-50 text-gray-900`}
    >
      <body className="min-h-full bg-gray-100 text-gray-900">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
