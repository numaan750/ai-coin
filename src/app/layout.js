import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/mutual-components/Navbar";
import Footer from "@/mutual-components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Coinora | AI Coin Identifier",
  description:
    "Identify coins from a photo, explore their history, and organize your discoveries with Coinora.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className={`${geistSans.className} flex min-h-full flex-col`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
