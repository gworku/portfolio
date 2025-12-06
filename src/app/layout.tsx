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
  title: "Girma Worku | Full-Stack AI Solutions Architect",
  description:
    "Girma Worku is a Full-Stack AI Solutions Architect specializing in building production-ready data products. Explore end-to-end MERN applications powered by advanced Machine Learning models.",
  keywords: [
    "Full-Stack AI Developer",
    "Machine Learning Engineer Portfolio",
    "React Data Visualization Expert",
    "Deploying AI Models to Web",
    "Data Science Product Developer",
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

