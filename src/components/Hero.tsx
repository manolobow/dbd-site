"use client";

import { motion } from "framer-motion";

const chevronVariants = {
  hidden: { opacity: 0 },
  visible: (i: number) => ({
    opacity: 1,
    transition: { delay: i * 0.1, duration: 0.3 },
  }),
};

const slideUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15 + 0.2, duration: 0.65, ease: "easeOut" },
  }),
};

function VendingMachine() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
      className="w-[320px] h-[420px] rounded-2xl overflow-hidden relative border-2 border-[#2d3a50]"
      style={{ background: "#1e2535" }}
    >
      {/* Header */}
      <div
        className="mx-4 mt-4 rounded-lg py-2.5 text-center font-grotesk font-bold text-lg tracking-widest"
        style={{ background: "#c8841a", color: "#2a1a08" }}
      >
        DIGITAL BOY
      </div>

      {/* Shelves */}
      {[0, 1, 2].map((row) => (
        <div key={row} className="grid grid-cols-6 gap-1 mx-4 mt-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <motion.div
              key={i}
              animate={{ y: [0, -2, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: (i + row) * 0.15,
                ease: "easeInOut",
              }}
              className="h-9 rounded-sm relative"
              style={{ background: "#c8841a" }}
            >
              <div
                className="absolute top-1 left-1/2 -translate-x-1/2 rounded-sm"
                style={{
                  width: "40%",
                  height: "8px",
                  background: "rgba(255,255,255,0.15)",
                }}
              />
            </motion.div>
          ))}
        </div>
      ))}

      {/* Side button */}
      <div className="absolute right-4 top-1/2 -translate-y-1/2">
        <div className="w-7 h-7 rounded-sm" style={{ background: "#c8841a" }} />
      </div>

      {/* Display */}
      <div className="mx-4 mt-3 rounded h-8 bg-black/60" />
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen grid grid-cols-1 lg:grid-cols-2 items-center px-6 md:px-10 pt-28 pb-20 gap-10"
    >
      {/* LEFT */}
      <div className="flex flex-col gap-7">
        {/* Chevrons */}
        <div className="flex gap-1">
          {Array.from({ length: 6 }).map((_, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={chevronVariants}
              initial="hidden"
              animate="visible"
              style={{
                width: 0,
                height: 0,
                borderTop: "14px solid transparent",
                borderBottom: "14px solid transparent",
                borderLeft: "18px solid #f4711e",
              }}
            />
          ))}
        </div>

        {/* Title */}
        <motion.h1
          custom={0}
          variants={slideUp}
          initial="hidden"
          animate="visible"
          className="font-grotesk font-bold uppercase text-cream leading-[1.0]"
          style={{ fontSize: "clamp(40px, 5vw, 70px)" }}
        >
          DIGITAL BOY:
          <br />
          THE SUPER AWESOME
          <br />
          GAMING AGENCY
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          custom={1}
          variants={slideUp}
          initial="hidden"
          animate="visible"
          className="font-mono text-orange uppercase tracking-wide leading-loose"
          style={{ fontSize: "clamp(11px, 1.2vw, 14px)" }}
        >
          INFLUENCER MARKETING. DIGITAL STRATEGY &amp; MEDIA. CREATIVE
          DIRECTION. AUDIOVISUAL PRODUCTION.
          <br />
          <br />
          DEEP IN GAMING CULTURE. BUILT TO DISRUPT — NOT TO IMPRESS.
        </motion.p>

        {/* CTA Form */}
        <motion.div
          custom={2}
          variants={slideUp}
          initial="hidden"
          animate="visible"
          className="flex max-w-md"
        >
          <input
            type="email"
            placeholder="CONTACT@DIGITALBOY.GG"
            className="flex-1 bg-transparent border border-cream/30 border-r-0 px-4 py-3 font-mono text-[11px] tracking-widest uppercase text-cream/40 placeholder-cream/30 outline-none focus:border-cream/60 transition-colors"
          />
          <button className="clip-arrow bg-cream text-bg font-grotesk font-bold text-sm tracking-widest uppercase px-7 py-3 hover:bg-orange hover:text-white transition-all duration-200">
            GET INFO
          </button>
        </motion.div>
      </div>

      {/* RIGHT — vending machine (hidden on mobile) */}
      <div className="hidden lg:flex justify-center items-center">
        <VendingMachine />
      </div>
    </section>
  );
}
