import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { BackToTop } from "@/components/ui/BackToTop";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Girma Worku | Software Programmer & IT Leader",
  description:
    "Girma Worku Assefa is an experienced Software Programmer and IT Leader with a Master's in Data Science. Specializing in digital transformation, ERP implementation, and large-scale billing systems for the public sector.",
  keywords: [
    "Software Programmer Ethiopia",
    "IT Leadership",
    "ERP Implementation",
    "Public Sector Digital Transformation",
    "Data Science",
    "Utility Billing Systems",
    "Full-Stack Development",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${outfit.variable} antialiased bg-brand-dark text-brand-secondary selection:bg-brand-primary selection:text-brand-dark`}
      >
        <ScrollProgress />
        <Navbar />
        {children}
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}

