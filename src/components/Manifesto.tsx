"use client";

import { motion } from "framer-motion";

const words = ["MIND", "INSPIRES", "BOUNDLESS", "IMAGI—", "NATION."];

export default function Manifesto() {
  return (
    <section
      id="manifesto"
      className="py-24 px-6 md:px-10 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center"
    >
      {/* Left: stacked display type */}
      <div className="overflow-hidden">
        {words.map((word, i) => (
          <motion.div
            key={word}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
            className="font-grotesk font-bold uppercase text-cream leading-[0.92]"
            style={{ fontSize: "clamp(58px, 8vw, 118px)" }}
          >
            {word}
          </motion.div>
        ))}
      </div>

      {/* Right: body copy */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="font-mono text-orange leading-loose"
        style={{ fontSize: "clamp(12px, 1.4vw, 15px)" }}
      >
        <p>
          Digital Boy is built for brands that live online and think ahead.
        </p>
        <br />
        <p>
          Born from gaming, raised on &apos;90s aesthetics, wired into a
          glitchy future.
        </p>
        <br />
        <p>
          We make content that moves, campaigns that resonate, and partnerships
          that last.
        </p>
      </motion.div>
    </section>
  );
}
