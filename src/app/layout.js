import { Barlow_Condensed, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFAB from "@/components/WhatsAppFAB";

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata = {
  title: {
    default: "Jeron Engineering Works — Caster Bearings, Pins & Industrial Fittings",
    template: "%s | Jeron Engineering Works",
  },
  description:
    "Manufacturer and supplier of caster bearings, fix caster pins, revolving casters, furniture fittings, and door stoppers since 2001. Based in Vasai Virar, Maharashtra.",
  keywords: [
    "caster bearings",
    "fix caster pins",
    "revolving casters",
    "furniture fittings",
    "door stoppers",
    "industrial hardware",
    "manufacturer India",
    "Maharashtra",
  ],
  openGraph: {
    title: "Jeron Engineering Works",
    description:
      "Manufacturer and supplier of caster bearings, pins, revolving casters, furniture fittings, and door stoppers since 2001.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${inter.variable} ${jetbrainsMono.variable} h-full`}
      data-scroll-behavior="smooth"
    >
      <body className="min-h-full flex flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFAB />
      </body>
    </html>
  );
}
