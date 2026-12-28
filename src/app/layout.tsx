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

const title = "Sahil Raj Malla | HR Leader, People & Culture & Pioneer";
const description =
  "Sahil Raj Malla is an HR leader and pioneer in Kathmandu specializing in talent acquisition, people operations, employee experience, organizational development and business leadership.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.sahilrajmalla.com.np"),
  title: {
    default: title,
    template: "%s | Sahil Raj Malla",
  },
  description,
  applicationName: "Sahil Raj Malla",
  authors: [{ name: "Sahil Raj Malla", url: "https://www.sahilrajmalla.com.np" }],
  creator: "Sahil Raj Malla",
  publisher: "Sahil Raj Malla",
  keywords: [
    "Sahil Raj Malla",
    "HR Leader",
    "People and Culture",
    "Talent Acquisition",
    "Technical Recruiter",
    "Pioneer",
    "Kathmandu",
    "Nepal",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title,
    description,
    url: "https://www.sahilrajmalla.com.np",
    siteName: "Sahil Raj Malla",
    locale: "en_US",
    type: "profile",
    firstName: "Sahil",
    lastName: "Malla",
    username: "sahilrajmalla",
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
    title,
    description,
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
  category: "portfolio",
};

export const viewport: Viewport = {
  themeColor: "#070706",
  width: "device-width",
  initialScale: 1,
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
