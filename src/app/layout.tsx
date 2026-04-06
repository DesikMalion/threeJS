import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "MR_Otomotif - Piston PoC",
  description: "Mixed Reality Piston Visualization for Meta Quest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${inter.className} antialiased bg-slate-900 text-slate-100`}>
        {children}
      </body>
    </html>
  );
}
