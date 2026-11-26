import type { Metadata, Viewport } from "next";
import { Open_Sans, Tinos } from "next/font/google";
import "./globals.css";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-body",
  display: "swap",
});

const tinos = Tinos({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "UBT Activities",
  description:
    "Concept prototype: the UBT Activities platform inside MyUBT. All events, names, dates and numbers are sample content.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F7F6FA",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${openSans.variable} ${tinos.variable}`}>
      <body>{children}</body>
    </html>
  );
}
