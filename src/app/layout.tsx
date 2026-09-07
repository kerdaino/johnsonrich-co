import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/geist/Geist-Latin-Variable.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  style: "normal",
  display: "swap",
});

const newsreader = localFont({
  src: "./fonts/newsreader/Newsreader-Latin-Variable.woff2",
  variable: "--font-newsreader",
  weight: "200 800",
  style: "normal",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://johnsonrich.com"),
  title: "JohnsonRich & Co. | Capital Intelligence Company",
  description:
    "We help people understand money, markets, and the forces shaping capital so they can make smarter decisions about wealth creation.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "JohnsonRich & Co.",
    title: "JohnsonRich & Co. | Capital Intelligence Company",
    description:
      "Capital intelligence for a changing economy.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "JohnsonRich & Co. — CAPITAL INTELLIGENCE COMPANY — Capital intelligence for a changing economy.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "JohnsonRich & Co. | Capital Intelligence Company",
    description:
      "Capital intelligence for a changing economy.",
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${newsreader.variable}`}>
      <body>{children}</body>
    </html>
  );
}
