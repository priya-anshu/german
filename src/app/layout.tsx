  import type { Metadata, Viewport } from "next";
  import { Inter } from "next/font/google";
  import "./globals.css";
  import AppShell from "@/components/AppShell";

  const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

  export const metadata: Metadata = {
  metadataBase: new URL("https://german-sable.vercel.app"),
  title: {
    default: "German – Learn, read, speak and write",
    template: "%s | German",
  },
  description:
    "Learn German step by step from A1 to advanced. Lessons, reading, speaking and writing practice.",
  applicationName: "German",
  appleWebApp: {
    capable: true,
    title: "German",
    statusBarStyle: "default",
  },
  openGraph: {
    title: "German – Learn, read, speak and write",
    description: "Learn German step by step from A1 to advanced.",
    siteName: "German",
    type: "website",
  },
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