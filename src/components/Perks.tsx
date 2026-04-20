"use client";

import { motion } from "framer-motion";
import { Megaphone, Target, Building2, Clapperboard } from "lucide-react";

interface Perk {
  id: number;
  icon: React.ReactNode;
  name: string;
  tagline: string;
  pct: number;
  active?: boolean;
}

const perks: Perk[] = [
  {
    id: 1,
    icon: <Megaphone size={22} className="opacity-80" />,
    name: "INFLUENCER MARKETING",
    tagline: "SPREAD THE WORD.",
    pct: 100,
    active: true,
  },
  {
    id: 2,
    icon: <Target size={22} className="opacity-80" />,
    name: "DIGITAL STRATEGY & MEDIA",
    tagline: "GET TO THE CHECKPOINT.",
    pct: 100,
  },
  {
    id: 3,
    icon: <Building2 size={22} className="opacity-80" />,
    name: "EVENT PRODUCTION",
    tagline: "AFK TO BE IRL.",
    pct: 88,
  },
  {
    id: 4,
    icon: <Clapperboard size={22} className="opacity-80" />,
    name: "AUDIOVISUAL PRODUCTION",
    tagline: "THE EYES, CHICO.",
    pct: 91,
    active: true,
  },
];

function PerkCard({ perk, index }: { perk: Perk; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`relative overflow-hidden px-7 py-9 transition-colors duration-200 group cursor-default ${
        perk.active ? "bg-bg-blue" : "bg-bg-card hover:bg-bg-card2"
      }`}
    >
      {/* Top row: icon + index */}
      <div className="flex justify-between items-start mb-10">
        <span className="text-cream">{perk.icon}</span>
        <span className="font-mono text-sm text-cream/40">[ {perk.id} ]</span>
      </div>

      {/* Perk name */}
      <p
        className={`font-grotesk font-bold text-base uppercase tracking-widest mb-4 ${
          perk.active ? "text-orange" : "text-cream group-hover:text-orange"
        } transition-colors duration-200`}
      >
        {perk.name}
      </p>

      {/* Footer row */}
      <div className="flex justify-between items-center">
        <span
          className={`font-mono text-[11px] uppercase tracking-widest ${
            perk.active ? "text-orange" : "text-cream/50"
          }`}
        >
          {perk.tagline}
        </span>
        <span className="font-mono text-sm text-cream/50">{perk.pct}%</span>
      </div>

      {/* Progress bar */}
      <motion.div
        className="absolute bottom-0 left-0 h-[2px] bg-orange"
        initial={{ width: 0 }}
        whileInView={{ width: `${perk.pct}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: index * 0.1 + 0.4, ease: "easeOut" }}
      />
    </motion.div>
  );
}

export default function Perks() {
  return (
    <section id="perks" className="py-24 px-6 md:px-10">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-grotesk font-bold uppercase text-cream leading-none"
          style={{ fontSize: "clamp(42px, 5vw, 72px)" }}
        >
          PERKS
        </motion.div>

        {/* Grid */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-0.5">
          {perks.map((perk, i) => (
            <PerkCard key={perk.id} perk={perk} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
