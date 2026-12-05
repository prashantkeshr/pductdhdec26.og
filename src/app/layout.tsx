import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://products.dhurta.org"),
  title: "Dhurta Products — apps, platforms, research and books",
  description:
    "Every Dhurta product in one place: apps, platforms, tools, research in peer-to-peer and wireless technology, and published books. Locally processed, security-by-design.",
  openGraph: {
    title: "Dhurta Products",
    description: "Every Dhurta product, live in one place.",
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
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&family=Overpass:wght@400;600;700&family=Red+Hat+Mono:wght@500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
