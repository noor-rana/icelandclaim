"use client";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { motion } from "framer-motion";
import { NAV_ITEMS } from "@/lib/constants";
import { Logo } from "./Logo";

export function Header() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="absolute inset-0 bg-[#0A0F1E]/80 backdrop-blur-xl border-b border-white/[0.03]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <motion.button
            onClick={() => scrollTo("#hero")}
            className="flex items-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <Logo />
          </motion.button>

          <nav className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollTo(item.href)}
                className="text-sm text-white/50 hover:text-white/90 transition-colors"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <ConnectButton label="Connect Wallet" />
        </div>
      </div>
    </header>
  );
}
