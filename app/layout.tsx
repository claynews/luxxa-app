import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import Providers from "@/components/providers/Providers";
import { AuthProvider } from "@/lib/auth/AuthContext";
import Navbar from "@/components/layout/Navbar";
import Sidebar from "@/components/layout/Sidebar";
import MobileTabBar from "@/components/layout/MobileTabBar";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0A0A0F",
};

export const metadata: Metadata = {
  title: "Luxxa — AI Companion Platform",
  description:
    "Premium AI companion and content generation platform. Chat, create, and generate with your AI companions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="min-h-screen">
        <Providers>
          <AuthProvider>
            <Suspense>
              <Navbar />
            </Suspense>
            <Sidebar />
            <main className="pt-16 pb-20 md:pb-0 md:pl-60">{children}</main>
            <MobileTabBar />
          </AuthProvider>
        </Providers>
      </body>
    </html>
  );
}
