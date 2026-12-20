  import type { Metadata, Viewport } from "next";
  import { Inter } from "next/font/google";
  import "./globals.css";
  import AppShell from "@/components/AppShell";

  const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

  export const metadata: Metadata = {
    title: "German – Learn, read, speak and write",
    description: "Learn German step by step from A1 to advanced.",
  };

  export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    viewportFit: "cover",
    themeColor: "#dc2626",
  };

  export default function RootLayout({
    children,
  }: {
    children: React.ReactNode;
  }) {
    return (
      <html lang="en">
        <body className={`${inter.variable} font-sans antialiased`}>
          <AppShell>{children}</AppShell>
        </body>
      </html>
    );
  }