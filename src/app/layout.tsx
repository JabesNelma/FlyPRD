import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as SonnerToaster } from "@/components/ui/sonner";
import { AppProviders } from "@/components/providers/app-providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PRD AI — Generator PRD bertenaga AI",
  description:
    "PRD AI adalah asisten Product Manager bertenaga AI yang mewawancarai Anda untuk menghasilkan Product Requirement Document profesional.",
  keywords: [
    "PRD",
    "Product Requirement Document",
    "AI",
    "Product Manager",
    "SaaS",
  ],
  authors: [{ name: "PRD AI" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "PRD AI — Generator PRD bertenaga AI",
    description:
      "Wawancara dengan AI Product Manager untuk menghasilkan PRD profesional.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <AppProviders>{children}</AppProviders>
        <Toaster />
        <SonnerToaster richColors closeButton position="top-right" />
      </body>
    </html>
  );
}
