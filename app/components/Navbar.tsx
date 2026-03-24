"use client";
import { useState } from "react";
import { X, Globe, HelpCircle, UserCircle2 } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = ["Vehicles", "Energy", "Charging", "Discover", "Shop"];

  return (
    // Changed bg-white to bg-transparent (Tesla style) or keep bg-white if you prefer
    // Added text-black here
    <nav className="fixed top-0 left-0 w-full z-100 flex items-center justify-between px-8 py-4 transition-colors duration-300 text-black bg-white">
      {/* 1. Logo */}
      <div className="flex-1">
        <Link
          href="/"
          className="text-black text-xl font-semibold tracking-[0.3em] uppercase"
        >
          TESLA
        </Link>
      </div>

      {/* 2. Desktop Center Links */}
      <div className="hidden lg:flex items-center gap-2">
        {navLinks.map((link) => (
          <Link
            key={link}
            href={`/${link.toLowerCase()}`}
            // Changed text-white to text-black
            className="px-4 py-2 text-sm font-semibold rounded-md text-black hover:bg-black/5 transition-colors"
          >
            {link}
          </Link>
        ))}
      </div>

      {/* 3. Desktop Right Icons */}
      <div className="flex-1 flex justify-end items-center gap-4">
        {/* Changed text-white to text-black */}
        <div className="hidden lg:flex items-center gap-4 text-black">
          <HelpCircle
            size={20}
            className="cursor-pointer hover:opacity-70 transition-opacity"
          />
          <Globe
            size={20}
            className="cursor-pointer hover:opacity-70 transition-opacity"
          />
          <UserCircle2
            size={20}
            className="cursor-pointer hover:opacity-70 transition-opacity"
          />
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(true)}
          // Changed text-white to text-black and adjusted background
          className="lg:hidden px-4 py-2 bg-black/5 backdrop-blur-md rounded-md text-black text-sm font-medium hover:bg-black/10 transition-all"
        >
          Menu
        </button>
      </div>

      {/* 4. Mobile Overlay Menu (Already set to bg-white text-black) */}
      <div
        className={`fixed inset-0 bg-white text-black z-110 p-8 flex flex-col transition-transform duration-500 ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-end">
          <button onClick={() => setIsMobileMenuOpen(false)} className="p-2">
            <X size={28} />
          </button>
        </div>

        <div className="flex flex-col gap-6 mt-12 text-lg font-medium text-black">
          {navLinks.map((link) => (
            <Link
              key={link}
              href="#"
              onClick={() => setIsMobileMenuOpen(false)}
              className="hover:pl-2 transition-all"
            >
              {link}
            </Link>
          ))}
          <Link href="#" onClick={() => setIsMobileMenuOpen(false)}>
            Support
          </Link>
          <div className="mt-8 flex items-center gap-2 text-sm text-gray-500">
            <Globe size={18} />
            <span>United States - English</span>
          </div>
        </div>
      </div>
    </nav>
  );
}
