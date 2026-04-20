"use client";

import { motion } from "framer-motion";

const sections = [
  {
    id: "talents",
    label: "FOR TALENTS",
    lines: [
      "No lock-ins. No BS.",
      "If you're a streamer, creator, or digital misfit with a voice: we want to hear from you.",
      "We offer real representation: transparency, campaign flow, brand safety, and respect.",
      "Want in?",
    ],
  },
  {
    id: "brands",
    label: "FOR BRANDS",
    lines: [
      "We connect your brand with powerful voices in gaming and digital culture.",
      "Need metrics? We've got dashboards.",
      "Need hype? We've got talent.",
      "Need speed? We move faster than patch updates.",
    ],
  },
];

export default function ForSection() {
  return (
    <section
      id="for-section"
      className="py-24 px-6 md:px-10 max-w-3xl mx-auto"
    >
      {sections.map((section, si) => (
        <motion.div
          key={section.id}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: si * 0.15 }}
          className="mb-20 last:mb-0"
        >
          <p className="font-mono font-medium text-base uppercase tracking-widest text-orange mb-6">
            {section.label}
          </p>
          <div className="font-mono text-sm text-cream/90 leading-loose space-y-2">
            {section.lines.map((line, li) => (
              <motion.p
                key={li}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: si * 0.15 + li * 0.06 + 0.2 }}
              >
                {line}
              </motion.p>
            ))}
          </div>
        </motion.div>
      ))}
    </section>
  );
}
