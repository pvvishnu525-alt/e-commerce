import type { Metadata } from "next";
import { Crimson_Pro, Commissioner, Spline_Sans_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Toast } from "@/components/Toast";

const crimson = Crimson_Pro({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-display" });
const commissioner = Commissioner({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-body" });
const mono = Spline_Sans_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "MF DESIGN — Luxury Horology",
  description: "Precision mechanical timepieces crafted in small, numbered runs.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${crimson.variable} ${commissioner.variable} ${mono.variable}`}>
      <body className="bg-surface text-on-surface font-body antialiased selection:bg-primary selection:text-on-primary">

        <CartProvider>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <div className="flex-1">{children}</div>
            <Footer />
            <Toast />
          </div>
        </CartProvider>
      </body>
    </html>
  );
}
