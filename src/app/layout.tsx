import type { Metadata } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { pageMetadata, SITE_TITLE } from "@/lib/metadata";
import "./globals.css";

const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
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
      <body className={`${schibsted.variable} antialiased`}>
        <Navbar />
        <main className="min-h-[60vh]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
