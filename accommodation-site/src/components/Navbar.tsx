"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import SAFlag from "./SAFlag";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { href: "/", label: "Home" },
    { href: "/accommodations", label: "Find a Place" },
  ];

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-9 h-9 bg-gradient-to-br from-[#007A4D] to-[#FFB612] rounded-lg flex items-center justify-center">
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1"
                />
              </svg>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold text-gray-900">
                iKhaya<span className="text-[#007A4D]">Rentals</span>
              </span>
              <SAFlag className="w-7 h-4" />
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  pathname === link.href
                    ? "text-[#007A4D]"
                    : "text-gray-600 hover:text-[#007A4D]"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/accommodations"
              className="bg-[#007A4D] text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-[#006040] transition-colors shadow-sm"
            >
              Secure Your Spot
            </Link>
          </div>

          <button
            className="md:hidden p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <svg
              className="w-6 h-6 text-gray-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden pb-4 border-t border-gray-100 mt-2 pt-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block py-2 text-gray-600 hover:text-[#007A4D]"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/accommodations"
              className="mt-2 block text-center bg-[#007A4D] text-white px-5 py-2 rounded-full text-sm font-medium"
              onClick={() => setMobileOpen(false)}
            >
              Secure Your Spot
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
