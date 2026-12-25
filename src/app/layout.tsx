import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans, DM_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { pageMetadata, SITE_TITLE } from "@/lib/metadata";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  ...pageMetadata({
    title: SITE_TITLE,
    description:
      "Mark Woods is Chief Product Officer at Bullish, leading product across Bullish Exchange and CoinDesk.",
    path: "/",
  }),
  // Each page sets its own canonical URL; the home page sets "/".
  alternates: undefined,
  metadataBase: new URL("https://www.markewoods.com"),
  title: { default: SITE_TITLE, template: "%s | Mark Woods" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${fraunces.variable} ${jakartaSans.variable} ${dmMono.variable} antialiased`}
      >
        <Navbar />
        <main className="min-h-screen pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
