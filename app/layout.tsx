import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import { BRAND } from "@/constants/brand";
import "./globals.css";

// Playfair Display — heading font (elegant, luxury feel)
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

// Poppins — body font (clean, modern, readable)
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: `${BRAND.name} | ${BRAND.tagline}`,
  description: `${BRAND.name} - ${BRAND.location}-এর একটি প্রিমিয়াম সেলুন। ${BRAND.tagline}.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-dark">
        {children}
      </body>
    </html>
  );
}
