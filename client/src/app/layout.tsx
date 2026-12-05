import type { Metadata, Viewport } from "next";
import { Outfit, Nunito_Sans } from "next/font/google";

import "./globals.css";
import ScrollToTop from "@/utils/ScrollToTop";
import FloatingChat from "@/components/FloatingChat";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import PromotionalPopupModal from "@/components/ui/PromotionalPopupModal";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const nunitoSans = Nunito_Sans({
  variable: "--font-nunito-sans",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "International School in Kadapa | AUREN International School",
  description:
    "Explore AUREN International School, Kadapa. Discover a progressive approach to education focused on experiential learning, critical thinking, creativity and future-ready skills.",
  keywords: [
    "International School in Kadapa",
    "Schools in Kadapa",
    "Best Schools in Kadapa",
    "School Admissions in Kadapa",
    "Future Ready Education",
    "Experiential Learning School",
    "Skill Based Learning",
    "Progressive Education",
    "Modern Education in Kadapa",
    "AUREN International School",
  ],
  authors: [{ name: "AUREN International School" }],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "AUREN International School, Kadapa | A New Vision of Learning",
    description:
      "Discover AUREN's vision of future-ready education, where academic foundations, experiential learning, creativity and technology come together.",
    type: "website",
    siteName: "AUREN International School",
    locale: "en_IN",
  },
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.ico",
    apple: "/logo192.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${outfit.variable} ${nunitoSans.variable} h-full antialiased`}
    >
      <body className="flex flex-col">
        <ScrollToTop />
        <PromotionalPopupModal />
        <FloatingChat />
        <Header />
        <main className="flex-1">{children}</main>
        <ToastContainer
          position="top-right"
          autoClose={4000}
          hideProgressBar
          newestOnTop
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="dark"
          toastStyle={{
            background: "transparent",
            boxShadow: "none",
            padding: 0,
          }}
        />
        <Footer />
      </body>
    </html>
  );
}