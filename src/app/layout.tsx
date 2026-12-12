import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });

export const metadata: Metadata = {
  title: "Global Koi Alliance — Koi Premium Jepang & Lokal, Garansi Hidup 14 Hari",
  description:
    "Beli koi premium Jepang & lokal dengan sertifikat, garansi hidup 14 hari, dan pengiriman beroksigen ke seluruh Indonesia & dunia. Katalog live, checkout aman dalam 2 menit.",
  keywords: ["koi", "ikan koi", "koi jepang", "beli koi", "kohaku", "sanke", "showa", "global koi alliance"],
  openGraph: {
    title: "Global Koi Alliance — Premium Japanese Koi",
    description: "Premium Japanese & local koi with certificate, 14-day live guarantee, and oxygen-packed worldwide delivery.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
