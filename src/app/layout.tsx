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
  metadataBase: new URL("https://smartflow-ai.jp"),
  title: "SmartFlow AI | 中小企業向け業務自動化AIツール",
  description:
    "メール対応、議事録作成、データ分析を自動化。SmartFlow AI は月額9,800円から導入できる中小企業向けAIツールです。500社以上の導入実績。",
  keywords: [
    "業務自動化",
    "AI",
    "中小企業",
    "メール自動化",
    "議事録作成",
    "データ分析",
    "SmartFlow AI",
  ],
  openGraph: {
    title: "SmartFlow AI | 中小企業向け業務自動化AIツール",
    description:
      "メール対応、議事録作成、データ分析を自動化。月額9,800円から導入可能。",
    type: "website",
    locale: "ja_JP",
    siteName: "SmartFlow AI",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SmartFlow AI - 中小企業向け業務自動化AIツール",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SmartFlow AI | 中小企業向け業務自動化AIツール",
    description:
      "メール対応、議事録作成、データ分析を自動化。月額9,800円から導入可能。",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
