import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import "./globals.css";

const display = Cormorant_Garamond({ variable: "--font-display", subsets: ["latin"], weight: ["400", "500", "600"] });
const sans = DM_Sans({ variable: "--font-sans", subsets: ["latin"], weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = { title: { default: "Bea Apelo Properties | Find a place to call yours", template: "%s | Bea Apelo Properties" }, description: "A considered collection of homes, spaces, and places to begin. Explore properties with Bea Apelo." };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="en" className={`${display.variable} ${sans.variable}`}><body><Header /><main>{children}</main><Footer /></body></html>;
}
