import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { getSiteUrl, shouldNoIndex } from "@/lib/config/site";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: {
    default: "Chetty Holdings",
    template: "%s · Chetty Holdings",
  },
  icons: {
    icon: [{ url: "/logos/chetty-holdings-short.png", type: "image/png" }],
    apple: "/logos/chetty-holdings-short.png",
  },
  description:
    "Chetty Holdings is a privately held investment and operating company focused on acquiring, building and scaling businesses across North America.",
  openGraph: {
    type: "website",
    siteName: "Chetty Holdings",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: shouldNoIndex() ? { index: false, follow: false } : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
