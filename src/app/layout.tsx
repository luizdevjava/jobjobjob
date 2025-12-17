import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Anúncios - Plataforma de Anúncios",
  description: "Plataforma moderna para publicar e encontrar anúncios incríveis",
  keywords: ["anúncios", "classificados", "plataforma", "negócios"],
  authors: [{ name: "Admin" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Anúncios - Plataforma de Anúncios",
    description: "Plataforma moderna para publicar e encontrar anúncios incríveis",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anúncios - Plataforma de Anúncios",
    description: "Plataforma moderna para publicar e encontrar anúncios incríveis",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
