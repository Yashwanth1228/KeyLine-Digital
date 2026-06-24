import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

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

export const metadata = {
  title: "Keyline Digital Consultant | Premium Compliance & Digital IT Solutions",
  description: "Keyline Digital Consultant (A unit of Veneasy Tech Private Limited) provides India Compliance Services (Trademark, Hallmark, FSSAI, LMPC) and Global IT Services (Web & App Development, Google & Meta Ads, AI Calling Agents). Grow your business under one roof.",
  keywords: "Keyline Digital, Veneasy Tech, Trademark Registration India, Hallmark support, FSSAI License, LMPC Registration, WLMPC support, Halal Certificate, Website Development, Mobile Application Development, Google Ads Management, Meta Ads, AI Calling Agent Solutions",
  authors: [{ name: "Keyline Digital Consultant", url: "https://keylinedigital.com" }],
  robots: "index, follow",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} scroll-smooth`}>
      <body className="bg-white text-slate-900 min-h-screen flex flex-col font-sans antialiased">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
