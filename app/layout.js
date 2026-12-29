import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import AOSInit from "@/components/AOSInit";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata = {
  title: "Hoover | Holiday Deals & Floor Care Essentials",
  description:
    "Discover Hoover vacuums, carpet cleaners, hard floor cleaners, spot cleaners, solutions, and accessories. 30 Day Free Returns and Fast & Free Shipping $100+.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#CC0025",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <body className="min-h-screen bg-white text-[#080808] antialiased selection:bg-[#CC0025] selection:text-white">
        <AOSInit />
        {children}
      </body>
    </html>
  );
}
