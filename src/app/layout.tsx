import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DivergixStudio — Yusup Suryadi | Web App Studio & AI Agency HQ",
  description:
    "DivergixStudio by Yusup Suryadi — flagship design studio, web application engineering house, and autonomous agentic AI agency.",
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
