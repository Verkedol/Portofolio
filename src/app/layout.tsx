import type { Metadata } from "next";
import {
  Inter,
  Caveat,
  Barlow_Condensed,
  Playfair_Display,
} from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-condensed",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif-editorial",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DivergixStudio — Yusup Suryadi | Web App Studio & AI Agency HQ",
  description:
    "DivergixStudio by Yusup Suryadi — flagship design studio, web application engineering house, IoT automation, and autonomous agentic AI agency.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${caveat.variable} ${barlowCondensed.variable} ${playfair.variable} dark`}
    >
      <body className="bg-[#04060A] text-white selection:bg-sky-300/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
