import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "The Sorbet Society | Pure Flavor Unleashed",
  description:
    "Experience the explosion of pure, artisanal sorbet. A luxury frozen dessert brand crafted with the finest ingredients.",
  keywords: ["sorbet", "luxury", "artisanal", "frozen dessert", "premium"],
  openGraph: {
    title: "The Sorbet Society",
    description: "Pure Flavor Unleashed",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfairDisplay.variable} ${inter.variable} antialiased`}
      >
        {/* Ambient glow effect */}
        <div className="ambient-glow" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
