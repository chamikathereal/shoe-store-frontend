import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SiteDataProvider } from "@/lib/siteDataContext";
import { getSiteData } from "@/lib/data";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export function generateMetadata(): Metadata {
  const siteData = getSiteData();
  const title = typeof siteData.content?.common?.websiteTitle === 'string'
    ? siteData.content.common.websiteTitle
    : typeof siteData.merchant?.businessName === 'string'
    ? siteData.merchant.businessName
    : "AURA FOOTWEAR";
  const desc = typeof siteData.content?.common?.shortDescription === 'string'
    ? siteData.content.common.shortDescription
    : typeof siteData.merchant?.description === 'string'
    ? siteData.merchant.description
    : "Discover stylish, comfortable footwear and order directly through WhatsApp with personalized customer care.";
  return {
    title: `${title} — Step Into Something Better`,
    description: desc,
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} font-sans h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-white text-stone-900 selection:bg-emerald-500 selection:text-white"
      >
        <Providers>
          <SiteDataProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </SiteDataProvider>
        </Providers>
      </body>
    </html>
  );
}
