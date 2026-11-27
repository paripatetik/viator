"use client";

import { motion } from "framer-motion";

export function IntroReveal({ children, className }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 42 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.65, ease: [0.22, 0.61, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function TeamReveal({ children, className, from = "left" }) {
  return (
    <motion.article
      initial={{ opacity: 0, x: from === "right" ? 64 : -64 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: [0.22, 0.61, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.article>
  );
}
