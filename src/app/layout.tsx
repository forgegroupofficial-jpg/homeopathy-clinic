import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ScrollBackground } from "@/components/ScrollBackground";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MobileBottomBar } from "@/components/MobileBottomBar";
import { DOCTOR_CONFIG } from "@/config/doctor";

const serifFont = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const sansFont = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: `${DOCTOR_CONFIG.name} | ${DOCTOR_CONFIG.qualification} — Homeopathy & Integrative Care`,
  description:
    "Individualised homeopathic consultations with a quiet, patient-centred approach. Based in Mayfair, London.",
  keywords: [
    "Homeopathy London",
    "Dr Elena Vance",
    "Mayfair Homeopath",
    "Harley Street Doctor",
    "Integrative Medicine",
    "Chronic Health",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${serifFont.variable} ${sansFont.variable}`}>
      <body className="antialiased font-sans text-[#1C201D] bg-[#FBF9F5]">
        <ScrollBackground>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <MobileBottomBar />
        </ScrollBackground>
      </body>
    </html>
  );
}
