"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const cols = [
  {
    title: "FOLLOW ME",
    links: [
      { label: "INSTAGRAM", href: "https://instagram.com" },
      { label: "LINKEDIN", href: "https://linkedin.com" },
      { label: "TWITTER X", href: "https://x.com" },
    ],
  },
  {
    title: "HUB LOCATIONS",
    links: [
      { label: "MIAMI, FLORIDA", href: "#" },
      { label: "BARCELONA, SPAIN", href: "#" },
      { label: "BUENOS AIRES, ARGENTINA", href: "#" },
    ],
  },
  {
    title: "CONTACT US",
    links: [
      { label: "CONTACT@DIGITALBOY.GG", href: "mailto:contact@digitalboy.gg" },
      { label: "WHATSAPP MESSAGE", href: "https://wa.me/" },
    ],
  },
];

export default function Footer() {
  return (
    <footer
      id="footer"
      className="border-t border-cream/[0.08] px-6 md:px-10 pt-16 pb-10"
    >
      {/* Giant agency name */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="font-grotesk font-bold uppercase text-cream leading-none mb-16 overflow-hidden whitespace-nowrap"
        style={{ fontSize: "clamp(34px, 6.5vw, 96px)" }}
      >
        DIGITALBOY AGENCY
      </motion.div>

      {/* Columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
        {cols.map((col, ci) => (
          <motion.div
            key={col.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: ci * 0.1 }}
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-orange mb-5">
              {col.title}
            </p>
            <div className="space-y-2.5">
              {col.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    link.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="block font-grotesk font-bold uppercase text-cream hover:text-orange transition-colors duration-200"
                  style={{ fontSize: "clamp(15px, 1.8vw, 22px)" }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="flex justify-between items-center pt-6 border-t border-cream/[0.08]">
        <p className="font-mono text-[11px] uppercase tracking-widest text-cream/30">
          ©2025 DOMINGO DESIGNS
        </p>
        <Link
          href="#hero"
          className="font-mono text-[11px] uppercase tracking-widest text-cream/30 hover:text-cream transition-colors duration-200"
        >
          GO BACK TO TOP
        </Link>
      </div>
    </footer>
  );
}
