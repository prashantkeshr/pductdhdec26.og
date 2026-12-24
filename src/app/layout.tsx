import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import JsonLd from "@/components/JsonLd";
import { siteData } from "@/lib/seo";
import { THEME_SCRIPT } from "@/lib/theme";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

export const metadata: Metadata = {
  metadataBase: new URL("https://products.dhurta.org"),
  title: "Dhurta Products — apps, platforms, research and books",
  description:
    "Every Dhurta product in one place: apps, platforms, tools, research in peer-to-peer and wireless technology, and published books.",
  // Product pages name their own address; this one is for the home page.
  alternates: { canonical: "/" },
  openGraph: {
    title: "Dhurta Products",
    description: "Every Dhurta product, live in one place.",
    url: "https://products.dhurta.org",
    siteName: "Dhurta Products",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

// "cover" lets env(safe-area-inset-*) report the notch and home indicator.
export const viewport: Viewport = { viewportFit: "cover" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // data-theme is rewritten by THEME_SCRIPT before React hydrates.
  return (
    <html lang="en" data-theme="dark" className={`${jakarta.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <JsonLd data={siteData} />
        {children}
      </body>
    </html>
  );
}
