"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Zap } from "lucide-react";
import { navLinks } from "@/lib/data";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glassmorphism border border-[#334155] bg-[#020617]/85 backdrop-blur-xl transition-all duration-300">
      <nav
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-2 group"
            aria-label="NovaFusion Studio - Home"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-cyan-500 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-200">
              <Zap className="w-4 h-4 text-white" fill="white" />
            </div>
            <span
              className={`font-bold text-lg tracking-tight transition-colors duration-300 ${
                 "text-white"
              }`}
            >
              NovaFusion{" "}
              <span className="text-gradient hidden sm:inline">Studio</span>
            </span>
          </a>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-1" role="list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => handleNavClick(link.href)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-purple-600/10 ${
                    "text-gray-300 hover:text-cyan-400"
                  }`}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleNavClick("#contact")}
              className="hidden md:inline-flex items-center px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white text-sm font-semibold shadow-lg hover:opacity-90 hover:scale-105 transition-all duration-200"
            >
              Start a Project
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-white transition-colors duration-200 hover:bg-[#0F172A]/80"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden overflow-hidden"
            >
              <ul
            className="glassmorphism mt-2 rounded-2xl border border-[#334155] bg-[#0F172A]/95 p-3"
            role="list"
          >
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <button
                      onClick={() => handleNavClick(link.href)}
                      className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium text-white/80 hover:bg-[#1E293B] hover:text-cyan-400 transition-all duration-200"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
                <li className="pt-1">
                  <button
                    onClick={() => handleNavClick("#contact")}
                    className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium text-white/80 hover:bg-[#1E293B] hover:text-cyan-400 transition-all duration-200"
                  >
                    Start a Project
                  </button>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
