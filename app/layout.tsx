import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import localFont from "next/font/local";

const satoshi = localFont({
  src: [
    {
      path: "../lib/fonts/Satoshi-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../lib/fonts/Satoshi-Bold.otf",
      weight: "700",
      style: "bold",
    },
    {
      path: "../lib/fonts/Satoshi-Medium.otf",
      weight: "500",
      style: "medium",
    },
    {
      path: "../lib/fonts/Satoshi-Light.otf",
      weight: "300",
      style: "thin",
    }
  ],
  variable: "--font-satoshi",
})

const integralCf = localFont({
  src: '../lib/fonts/integralcf-bold.otf',
  variable: '--font-integral-cf'
})

export const metadata: Metadata = {
  title: "Shop.co",
  description: "The landing page for an e-commerce website.",
  openGraph: {
    title: "Shop.co",
    description: "The landing page for an e-commerce website.",
    url: "https://shop-co.lynkeb.com",
    siteName: "Shop.co",
    images: [
      {
        url: "/home/hero.png",
        width: 1200,
        height: 630,
        alt: "Shop.co Landing Page"
      }
    ],
    locale: "en-US",
    type: "website"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${satoshi.variable} ${satoshi.className} ${integralCf.variable} antialiased`}
      >
        <Header />
        {children}
      </body>
    </html>
  );
}
