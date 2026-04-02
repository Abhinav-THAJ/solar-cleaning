import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import CustomCursor from "@/components/CustomCursor";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "SolarClean Pro — Precision Solar Panel Cleaning",
    template: "%s | SolarClean Pro",
  },
  description:
    "Professional solar panel cleaning services that restore peak efficiency, increase energy output by up to 30%, and extend system lifespan. Residential, commercial, and industrial.",
  keywords: [
    "solar panel cleaning",
    "solar maintenance",
    "solar efficiency",
    "residential solar cleaning",
    "commercial solar cleaning",
  ],
  openGraph: {
    title: "SolarClean Pro — Precision Solar Panel Cleaning",
    description: "Maximize solar efficiency with professional, certified cleaning services.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <CustomCursor />
        <SmoothScrollProvider>
          <ScrollProgress />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
