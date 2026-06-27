import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bijan Bar & Restaurant | Fine Malay Cuisine, Kuala Lumpur",
  description:
    "Bijan Bar & Restaurant — pioneering refined Malay dining since 2003. Set in a colonial bungalow on Jalan Ceylon, Bukit Ceylon, Kuala Lumpur. Reserve your table today.",
  openGraph: {
    title: "Bijan Bar & Restaurant",
    description: "Fine Malay Cuisine Since 2003 · Jalan Ceylon, Kuala Lumpur",
    siteName: "Bijan Bar & Restaurant",
    locale: "en_MY",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0F0D0B] text-[#F2EDE4]">
        {children}
      </body>
    </html>
  );
}
