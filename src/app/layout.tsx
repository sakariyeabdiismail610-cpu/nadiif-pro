import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://nadiifpro.com"),

  title: {
    default: "NADIIF PRO | Professional Cleaning Services in Hargeisa",
    template: "%s | NADIIF PRO",
  },

  description:
    "NADIIF PRO provides professional home cleaning, compound cleaning and office cleaning services in Hargeisa, Somaliland. Contact us to book your cleaning service.",

  keywords: [
    "Cleaning services in Hargeisa",
    "Home cleaning Hargeisa",
    "Office cleaning Hargeisa",
    "Compound cleaning Hargeisa",
    "Professional cleaners Somaliland",
    "NADIIF PRO",
  ],

  openGraph: {
    title: "NADIIF PRO | A Cleaner Space. A Better Life.",
    description:
      "Professional cleaning services for homes, compounds and offices in Hargeisa, Somaliland.",
    siteName: "NADIIF PRO",
    locale: "en_US",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },

  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}