"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Youtube, Instagram } from "lucide-react";
import { fighters } from "@/lib/fighters";

function TikTokIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-label="TikTok"
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.19 8.19 0 0 0 4.79 1.52V6.76a4.84 4.84 0 0 1-1.02-.07z" />
    </svg>
  );
}

export default function Fighters() {
  return (
    <section id="fighters" className="py-20">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="font-grotesk font-bold text-center uppercase text-cream mb-3"
        style={{ fontSize: "clamp(28px, 4vw, 52px)" }}
      >
        CHOOSE YOUR FIGHTER
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="font-mono text-sm text-cream/50 text-center mb-14"
      >
        Keep scrolling — there&apos;s more fighters to the right →
      </motion.p>

      {/* Horizontal scroll container */}
      <div className="flex gap-5 overflow-x-auto px-6 md:px-10 pb-6 scrollbar-orange">
        {fighters.map((fighter, i) => (
          <motion.div
            key={fighter.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            whileHover={{ y: -6, transition: { duration: 0.25 } }}
            className="flex-none w-[280px] rounded-2xl overflow-hidden relative cursor-pointer group"
          >
            {/* Image */}
            <div
              className="relative w-full h-[340px]"
              style={{ background: fighter.bgColor }}
            >
              <Image
                src={fighter.image}
                alt={fighter.name}
                fill
                className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                sizes="280px"
              />
            </div>

            {/* Info overlay */}
            <div
              className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-4 py-3.5 rounded-b-2xl"
              style={{ background: "rgba(232,217,202,0.93)" }}
            >
              <div>
                <p className="font-grotesk font-bold text-[17px] text-bg leading-none">
                  {fighter.name}
                </p>
                <p className="font-mono text-[11px] uppercase text-bg/60 mt-1 tracking-wider">
                  {fighter.game}
                </p>
              </div>

              <div className="flex gap-2">
                {fighter.socials.youtube && (
                  <a
                    href={fighter.socials.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-full bg-bg/10 hover:bg-bg/20 flex items-center justify-center text-bg transition-colors"
                    aria-label={`${fighter.name} on YouTube`}
                  >
                    <Youtube size={14} />
                  </a>
                )}
                {fighter.socials.instagram && (
                  <a
                    href={fighter.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-full bg-bg/10 hover:bg-bg/20 flex items-center justify-center text-bg transition-colors"
                    aria-label={`${fighter.name} on Instagram`}
                  >
                    <Instagram size={14} />
                  </a>
                )}
                {fighter.socials.tiktok && (
                  <a
                    href={fighter.socials.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-full bg-bg/10 hover:bg-bg/20 flex items-center justify-center text-bg transition-colors"
                    aria-label={`${fighter.name} on TikTok`}
                  >
                    <TikTokIcon />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
