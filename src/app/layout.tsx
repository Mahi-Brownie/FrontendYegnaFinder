import type { Metadata } from "next";
import { Inter, Noto_Sans_Arabic, Noto_Sans_Ethiopic, Poppins } from "next/font/google";
import { defaultMetadata } from "@/config/site";
import { cn } from "@/lib/utils";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const notoSansEthiopic = Noto_Sans_Ethiopic({
  variable: "--font-noto-sans-ethiopic",
  subsets: ["ethiopic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const notoSansArabic = Noto_Sans_Arabic({
  variable: "--font-noto-sans-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = defaultMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full antialiased",
        poppins.variable,
        inter.variable,
        notoSansEthiopic.variable,
        notoSansArabic.variable,
      )}
    >
      <body className="bg-background-gray text-navy flex min-h-full flex-col font-sans">
        {children}
      </body>
    </html>
  );
}
