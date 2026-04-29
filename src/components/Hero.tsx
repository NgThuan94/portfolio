"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

const words = ["Next.js", "React", "HubSpot CMS"];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const wordVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

export default function Hero() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          opacity: 0.3,
        }}
      />

      {/* Glow */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      <motion.div
        className="relative z-10 text-center max-w-4xl"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.p
          variants={wordVariants}
          className="text-sm font-medium mb-4 tracking-widest uppercase"
          style={{ color: "var(--accent)" }}
        >
          Frontend Developer
        </motion.p>

        <motion.h1
          variants={wordVariants}
          className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
          style={{ color: "var(--text)" }}
        >
          Nguyen Thuan
        </motion.h1>

        <motion.p
          variants={wordVariants}
          className="text-lg md:text-xl max-w-2xl mx-auto mb-4 leading-relaxed"
          style={{ color: "var(--muted)" }}
        >
          Building fast, accessible, and beautiful web experiences with
        </motion.p>

        {/* Rotating tech words */}
        <motion.div
          variants={wordVariants}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {words.map((word) => (
            <span
              key={word}
              className="px-3 py-1 text-sm font-medium rounded-full"
              style={{
                background: "rgba(99,102,241,0.12)",
                border: "1px solid rgba(99,102,241,0.3)",
                color: "var(--accent-hover)",
              }}
            >
              {word}
            </span>
          ))}
        </motion.div>

        <motion.div variants={wordVariants} className="flex flex-wrap justify-center gap-4">
          <button
            onClick={() => scrollTo("#projects")}
            className="px-6 py-3 rounded-full font-semibold transition-all duration-200 text-sm"
            style={{ background: "var(--accent)", color: "#fff" }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "var(--accent-hover)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "var(--accent)")}
          >
            View Projects
          </button>
          <button
            onClick={() => scrollTo("#contact")}
            className="px-6 py-3 rounded-full font-semibold transition-all duration-200 text-sm"
            style={{
              background: "transparent",
              color: "var(--text)",
              border: "1px solid var(--border)",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--muted)")}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
          >
            Contact Me
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        onClick={() => scrollTo("#projects")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 cursor-pointer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        style={{ color: "var(--muted)" }}
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.button>
    </section>
  );
}
