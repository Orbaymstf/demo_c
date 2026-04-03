import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Mustafa Orbay | Premium Medical Aesthetic Clinic & Skin Rejuvenation",
    template: "%s | Mustafa Orbay Aesthetic Clinic"
  },
  description: "Bespoke medical aesthetic treatments by Mustafa Orbay. Specialized in lip sculpting, anti-wrinkle injections, and clinical skin rejuvenation. Experience our artistic perspective on beauty.",
  keywords: ["Aesthetic Clinic", "Lip Fillers", "Botox", "Skin Care", "Medical Aesthetics", "Dermal Fillers", "Anti-aging", "Luxury Clinic"],
  authors: [{ name: "Mustafa Orbay Medical Team" }],
  creator: "Mustafa Orbay",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://mustafaorbay.com",
    siteName: "Mustafa Orbay Aesthetic Clinic",
    title: "Mustafa Orbay | Premium Medical Aesthetic Clinic",
    description: "Bespoke medical aesthetic treatments by Mustafa Orbay. Specialized in lip sculpting, anti-wrinkle injections, and clinical skin rejuvenation.",
    images: [
      {
        url: "/og-image.png", // This should be the premium hero image
        width: 1200,
        height: 630,
        alt: "Mustafa Orbay Aesthetic Clinic Interior",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mustafa Orbay | Premium Medical Aesthetic Clinic",
    description: "Bespoke medical aesthetic treatments by Mustafa Orbay.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
