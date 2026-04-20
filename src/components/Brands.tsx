"use client";

import { motion } from "framer-motion";

const brands = [
  "logitech G",
  "CyberGhost",
  "FITCHIN",
  "WARGAMING",
  "IGG",
  "HONOR",
  "VISA",
  "UBISOFT",
  "RAZER",
  "ALIENWARE",
];

export default function Brands() {
  // Duplicate for seamless infinite scroll
  const doubled = [...brands, ...brands];

  return (
    <section
      id="brands"
      className="py-20 px-6 md:px-10 border-t border-cream/[0.08] overflow-hidden"
    >
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="font-grotesk font-bold text-center uppercase text-orange mb-14"
        style={{ fontSize: "clamp(22px, 3vw, 38px)" }}
      >
        TRUSTED BY THE FINAL BOSSES
      </motion.h2>

      <div className="overflow-hidden">
        <motion.div
          className="flex gap-20 items-center"
          style={{ width: "max-content" }}
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "linear",
          }}
          whileHover={{ animationPlayState: "paused" }}
        >
          {doubled.map((brand, i) => (
            <span
              key={i}
              className="font-grotesk font-bold text-lg tracking-widest text-cream/50 whitespace-nowrap hover:text-cream transition-colors duration-200 cursor-default"
            >
              {brand}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
