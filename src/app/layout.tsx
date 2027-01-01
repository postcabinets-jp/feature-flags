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
  title: "Feature Flags | POSTCABINETS",
  description: "Turn features on and off per environment and roll them out by percentage. 機能のオン・オフを環境ごとに切り替え、割合を決めて公開するアプリです。",
  openGraph: {
    title: "Feature Flags",
    description: "Turn features on and off per environment and roll them out by percentage. 機能のオン・オフを環境ごとに切り替え、割合を決めて公開するアプリです。",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
