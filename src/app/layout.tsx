import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hilma Putri Andriyani Lestari | Portofolio",
  description:
    "Portofolio mahasiswa Teknik Informatika ITG, dibangun dengan Next.js 16, shadcn/ui, efek ala Aceternity UI, Lucide React, dan Motion.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${GeistSans.variable} ${GeistMono.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-white font-sans text-slate-900">
        {children}
      </body>
    </html>
  );
}
