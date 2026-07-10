"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Mail } from "lucide-react";
import Logo from "./Logo";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { name: "About Us", href: "/about" },
    { name: "Painting", href: "/painting" },
    { name: "Plastering", href: "/plastering" },
    { name: "Contact Us", href: "/contact" },
  ];

  const isActive = (path: string) => {
    return pathname === path;
  };

  return (
    <>
      {/* Top Banner with Contact Details */}
      <div className="bg-[#032C55] text-white py-3 px-6 border-b border-white/10 text-sm md:text-base font-medium">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
          <div className="flex items-center gap-6">
            <a href="tel:02108779900" className="flex items-center gap-2 hover:text-amber-400 transition-colors">
              <Phone className="w-4 h-4 text-amber-400" />
              <span className="font-bold text-base">021 0877 9900</span>
            </a>
            <a href="mailto:info.jampropainting@gmail.com" className="flex items-center gap-2 hover:text-amber-400 transition-colors">
              <Mail className="w-4 h-4 text-amber-400" />
              <span className="hidden sm:inline font-bold">info.jampropainting@gmail.com</span>
            </a>
          </div>
          <div className="text-amber-400 font-extrabold tracking-widest uppercase text-xs">
            NEW ZEALAND WIDE PROFESSIONAL SERVICES
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-md border-b border-gray-150 py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-24">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <Link href="/" className="flex items-center">
                {/* Custom SVG logo component */}
                <Logo className="scale-90 md:scale-100 transform origin-left" showTagline={false} />
              </Link>
            </div>

            {/* Desktop Nav Links */}
            <nav className="hidden md:flex space-x-10">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`text-base font-bold transition-all duration-200 py-2 border-b-2 tracking-wide uppercase ${
                    isActive(item.href)
                      ? "border-[#0662B9] text-[#0662B9] scale-105"
                      : "border-transparent text-[#032C55] hover:text-[#0662B9] hover:border-[#0662B9]/30"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* Contact CTA Button */}
            <div className="hidden md:flex items-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-7 py-3 border border-transparent text-base font-extrabold rounded-md text-white bg-[#0662B9] hover:bg-[#032C55] transition-all duration-300 shadow-md hover:shadow-lg active:scale-95 uppercase tracking-wider"
              >
                Get Free Estimate
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-[#032C55] hover:text-[#0662B9] hover:bg-gray-100 focus:outline-none transition-colors"
                aria-expanded="false"
              >
                <span className="sr-only">Open main menu</span>
                {isOpen ? <X className="block h-8 w-8" /> : <Menu className="block h-8 w-8" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-white border-b border-gray-100 animate-in slide-in-from-top-4 duration-200">
            <div className="px-4 pt-4 pb-6 space-y-2 sm:px-6">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3.5 rounded-md text-lg font-bold uppercase tracking-wider ${
                    isActive(item.href)
                      ? "bg-gray-50 text-[#0662B9] border-l-4 border-[#0662B9]"
                      : "text-[#032C55] hover:bg-gray-50 hover:text-[#0662B9]"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-6 pb-2 border-t border-gray-100">
                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center px-6 py-4 text-lg font-extrabold text-white bg-[#0662B9] rounded-md shadow-md hover:bg-[#032C55] uppercase tracking-wider"
                >
                  Get Free Estimate
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
