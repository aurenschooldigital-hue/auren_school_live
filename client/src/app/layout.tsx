import {
  Playfair_Display,
  Manrope,
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
} from "next/font/google";

import "./globals.css";
import ScrollToTop from "@/utils/ScrollToTop";
import FloatingChat from "@/components/FloatingChat";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import PromotionalPopupModal from "@/components/ui/PromotionalPopupModal";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Auren International School | Co-Educational School in Kadapa",
  description:
    "Auren International School, EMC Kopparthy, Kadapa. Inaugural admissions AY 2027–28 for Pre-KG to Grade 8, with a CBSE pathway aligned to NEP 2020 and NCF.",
  keywords: [
    "Auren International School",
    "Auren International School Kadapa",
    "international school in Kadapa",
    "best school in Kadapa",
    "CBSE school in Kadapa",
    "co-educational school in Kadapa",
    "residential school in Kadapa",
    "boarding school in Kadapa",
    "day and residential school Kadapa",
    "school admissions Kadapa 2027-28",
    "Pre-KG to Grade 8 school Kadapa",
    "NEP 2020 school Andhra Pradesh",
    "school in Kopparthy Kadapa",
    "EMC Kopparthy school",
    "top schools in Andhra Pradesh",
    "primary school admissions Kadapa",
    "inquiry based learning school India",
  ],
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
      className={`${playfair.variable} ${manrope.variable} ${cormorant.variable} ${jakarta.variable} h-full antialiased`}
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
