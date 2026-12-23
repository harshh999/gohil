import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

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

const siteTitle = "Harsh Gohil | Web Designer & Creative Developer";
const siteDescription =
  "Explore selected websites and digital experiences designed and developed by Harsh Gohil, an independent web designer and creative developer based in Ahmedabad, India.";

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  authors: [{ name: "Harsh Gohil" }],
  creator: "Harsh Gohil",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: siteTitle,
    description: siteDescription,
    siteName: "Harsh Gohil",
  },
  twitter: {
    card: "summary",
    title: siteTitle,
    description: siteDescription,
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
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#FAFAF8] text-[#171717] font-sans selection:bg-[#171717] selection:text-[#FAFAF8]">
        {children}
      </body>
    </html>
  );
}
