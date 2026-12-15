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

export const metadata: Metadata = {
  title: "대산유통 통합 ERP MVP",
  description: "행사 일정, 매출, 정산을 연결하는 대산유통 업무 시스템",
  icons: {
    icon: [{ url: "/favicon-daesan-brand.svg", type: "image/svg+xml" }],
    shortcut: "/favicon-daesan-brand.svg",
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
