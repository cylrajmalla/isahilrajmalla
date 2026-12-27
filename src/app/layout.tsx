import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.sahilrajmalla.com.np"),
  title: "Sahil Raj Malla | HR Leader, People & Culture & Entrepreneur",
  description:
    "Sahil Raj Malla is an HR leader and entrepreneur specializing in talent acquisition, people operations, employee experience, organizational development and business leadership.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Sahil Raj Malla | HR Leader, People & Culture & Entrepreneur",
    description:
      "Sahil Raj Malla is an HR leader and entrepreneur specializing in talent acquisition, people operations, employee experience, organizational development and business leadership.",
    url: "https://www.sahilrajmalla.com.np",
    siteName: "Sahil Raj Malla",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Illustrated portrait of Sahil Raj Malla",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sahil Raj Malla | HR Leader, People & Culture & Entrepreneur",
    description:
      "HR leader and entrepreneur specializing in talent acquisition, people operations, employee experience, organizational development and business leadership.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#070706",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${display.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#070706] text-[#f6f1e6]">{children}</body>
    </html>
  );
}
