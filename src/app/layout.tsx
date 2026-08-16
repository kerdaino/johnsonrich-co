import type { Metadata } from "next";
import { Geist, Newsreader } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://johnsonrich.com"),
  title: "JohnsonRich & Co. | Capital Intelligence Company",
  description:
    "Replace financial guesswork with clearer thinking about your money, capital markets, and the forces shaping tomorrow’s economy.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "JohnsonRich & Co. Ltd.",
    title: "JohnsonRich & Co. | Capital Intelligence Company",
    description:
      "Think more clearly about your money, the markets, and where value is moving in a changing economy.",
    images: [
      {
        url: "/og.png",
        width: 1729,
        height: 910,
        alt: "JohnsonRich & Co. Ltd. — Capital intelligence for a changing economy.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "JohnsonRich & Co. | Capital Intelligence Company",
    description:
      "Think more clearly about your money, the markets, and where value is moving in a changing economy.",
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
