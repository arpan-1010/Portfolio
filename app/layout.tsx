import type { Metadata, Viewport } from "next";
import { Outfit, Inter } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const title = "Arpan Mondal — Full Stack, Web3 & AI Engineer";
const description =
  "Portfolio of Arpan Mondal, M.Tech CSE student at IIIT Guwahati. Full stack apps, multiplayer games, on-chain tools and deep-learning research.";

export const metadata: Metadata = {
  metadataBase: new URL("https://iamarpan-portfolio.vercel.app"),
  title: { default: "Arpan Mondal - Portfolio", template: "%s · Arpan Mondal" },
  description,
  keywords: [
    "Arpan Mondal",
    "portfolio",
    "full stack developer",
    "Web3",
    "AI engineer",
    "IIIT Guwahati",
  ],
  authors: [{ name: "Arpan Mondal" }],
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Arpan Mondal",
    title,
    description,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a2a2d",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}