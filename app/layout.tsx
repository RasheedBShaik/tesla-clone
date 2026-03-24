import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tesla Clone | Electric Cars, Solar & Clean Energy",
  description:
    "Experience the future of sustainable energy with our custom Tesla-inspired interface.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased selection:bg-gray-200 selection:text-black`}
    >
      <body className="min-h-full bg-white text-[#171a20] transition-colors duration-300 overflow-x-hidden">
        <div className="pt-17 bg-red-400">
          <Navbar />
        </div>
        {children}
      </body>
    </html>
  );
}