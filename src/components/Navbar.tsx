"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-10 py-5 transition-all duration-300 ${
        scrolled
          ? "bg-bg/95 backdrop-blur-md border-b border-cream/10"
          : "bg-transparent"
      }`}
    >
      <Link href="#hero" className="flex flex-col leading-none group">
        <span className="font-grotesk font-bold text-[13px] tracking-wide text-cream group-hover:text-orange transition-colors duration-200">
          DIGITAL
        </span>
        <span className="font-grotesk font-bold text-[13px] tracking-wide text-cream group-hover:text-orange transition-colors duration-200">
          BOY
        </span>
      </Link>

      <a
        href="mailto:contact@digitalboy.gg"
        className="font-mono text-xs tracking-widest uppercase text-cream border border-cream/50 px-5 py-2 hover:bg-cream hover:text-bg transition-all duration-200"
      >
        GET INFO
      </a>
    </motion.nav>
  );
}
