import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://nafisreza.com"),
  title: "Nafis Reza",
  description:
    "Software engineer and engineering leader. Head of Engineering at Lomi.",
  keywords: ["Nafis Reza", "nafisreza", "software engineer", "head of engineering"],
  openGraph: {
    title: "Nafis Reza",
    description:
      "Software engineer and engineering leader. Head of Engineering at Lomi.",
    url: "https://nafisreza.com",
    siteName: "Nafis Reza",
    locale: "en_US",
    type: "website",
    images: [{ url: "/nafisreza.jpg", width: 800, height: 800, alt: "Nafis Reza" }],
  },
  twitter: {
    title: "Nafis Reza",
    card: "summary",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} mx-auto min-h-screen max-w-xl bg-neutral-950 px-6 py-16 text-[15px] text-neutral-300 antialiased sm:py-24`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
