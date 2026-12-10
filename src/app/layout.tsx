import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DivergixStudio — Design Studio, Web App & AI Agency HQ",
  description:
    "DivergixStudio is a flagship design studio, web application engineering house, and autonomous AI agency building zero-limit digital products worldwide.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} dark`}>
      <body className="bg-[#04060A] text-white selection:bg-sky-300/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
