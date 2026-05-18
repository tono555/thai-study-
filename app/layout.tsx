import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "タイ語勉強",
  description: "タイ人がよく使う日常会話フレーズ練習アプリ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="h-full antialiased">
      <body className="min-h-full bg-gray-50">{children}</body>
    </html>
  );
}
