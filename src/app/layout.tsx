import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://products.dhurta.org"),
  title: "Dhurta Products — Privacy-first apps, tools & platforms",
  description:
    "Every Dhurta product in one place — 16 privacy-first apps, platforms, tools, and research projects built for people who value craftsmanship and local-first computing.",
  openGraph: {
    title: "Dhurta Products",
    description: "16 privacy-first products. One portfolio.",
    url: "https://products.dhurta.org",
    siteName: "Dhurta Products",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@400;500&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
