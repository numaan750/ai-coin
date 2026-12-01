import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/mutual-components/Navbar";
import Footer from "@/mutual-components/Footer";

function getMetadataBase() {
  const configuredUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.RANKONPILOT_WEBSITE_URL ||
    "https://coinora.com";

  try {
    return new URL(configuredUrl);
  } catch {
    return new URL("https://coinora.com");
  }
}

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
  metadataBase: getMetadataBase(),
  title: "Coinora | AI Coin Identifier",
  description:
    "Identify coins from a photo, explore their history, and organize your discoveries with Coinora.",
};

export default async function RootLayout({ children, params }) {
  const resolvedParams = await params;
  const locale = resolvedParams?.locale;
  const lang =
    locale === "de"
      ? "de-DE"
      : locale === "fr"
        ? "fr-FR"
        : locale === "ru"
          ? "ru-RU"
          : locale === "cn"
            ? "zh-CN"
            : locale === "br"
              ? "pt-BR"
              : locale === "jp"
                ? "ja-JP"
                : locale === "mx"
                  ? "es-MX"
                  : locale === "vn"
                    ? "vi-VN"
                    : locale === "it"
                      ? "it-IT"
                      : locale === "sa"
                        ? "ar-SA"
                        : locale === "uk"
                          ? "en-GB"
                          : "en-US";

  return (
    <html
      lang={lang}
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
