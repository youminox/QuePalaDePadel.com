import type { Metadata } from "next";
import { Hanken_Grotesk } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import ClientEffects from "@/components/ClientEffects";
import ChatWidget from "@/components/ChatWidget";
import {
  ADSENSE_CLIENT,
  SITE_DOMAIN,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_URL,
} from "@/lib/site";
import AmazonClickTracker from "./AmazonClickTracker";

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["600", "900"],
  variable: "--font-hanken",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_DOMAIN} — ${SITE_TAGLINE}`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Guía especializada en pádel para España y Latinoamérica: recomendador interactivo de palas según nivel, estilo, peso, forma, balance y presupuesto, más comparativas reales en Amazon.",
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: SITE_DOMAIN,
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={hanken.variable}>
      <head>
        <Script
          id="adsense-auto-ads"
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </head>
      <body className="min-h-screen antialiased">
        <ClientEffects />
        <SiteHeader />
        <main>{children}</main>
        <Footer />
        <ChatWidget />
              <AmazonClickTracker />
      </body>
    </html>
  );
}
