import type { Metadata } from "next";
import { Bodoni_Moda, Sora } from "next/font/google";
import "./globals.css";

const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "The Sorbet Society | Artisanal Frozen Indulgence",
  description:
    "Experience the pinnacle of frozen luxury. Hand-crafted sorbets from the world's finest fruits, flash-frozen at peak perfection.",
  keywords: ["sorbet", "luxury", "artisanal", "frozen dessert", "premium"],
  icons: {
    icon: [
      { url: "/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon/favicon.ico" },
    ],
    apple: [
      { url: "/favicon/apple-touch-icon.png" },
    ],
    other: [
      {
        rel: "manifest",
        url: "/favicon/site.webmanifest",
      },
    ],
  },
  openGraph: {
    title: "The Sorbet Society",
    description: "Pure Flavor Unleashed",
    type: "website",
  },
};

import CustomCursor from "@/components/CustomCursor";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${bodoniModa.variable} ${sora.variable}`}>
        <CustomCursor />
        <div className="ambient-glow" />
        {children}
      </body>
    </html>
  );
}
