import type { Metadata } from "next";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SmoothScroll from "../components/SmoothScroll";
import { ScrollProgress } from "../utils/animations";
import PageTransition from "../components/PageTransition";

export const metadata: Metadata = {
  title: "GU FEST",
  description: "GU FEST website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Sans:ital,wght@0,400..700;1,400..700&family=League+Gothic&family=League+Spartan:wght@100..900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-black min-h-screen font-['League_Spartan'] text-white overflow-x-hidden">
        <SmoothScroll />
        <ScrollProgress />
        <Navbar />
        <PageTransition>
            {children}
        </PageTransition>
        <Footer />
      </body>
    </html>
  );
}
