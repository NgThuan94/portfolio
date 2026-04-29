"use client";

import { motion } from "framer-motion";
import { Code2, Layout, Rocket } from "lucide-react";

const highlights = [
  {
    icon: Layout,
    title: "UI/UX Focused",
    desc: "Pixel-perfect interfaces with attention to animation, responsiveness, and accessibility.",
  },
  {
    icon: Code2,
    title: "CMS Expertise",
    desc: "3+ production HubSpot themes with custom modules, HubL templates, and field systems.",
  },
  {
    icon: Rocket,
    title: "Full Delivery",
    desc: "From monorepo setup to cloud deployment — Next.js, Docker, Azure, Vercel.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <p className="text-sm font-medium tracking-widest uppercase mb-3" style={{ color: "var(--accent)" }}>
            About
          </p>
          <h2 className="text-4xl md:text-5xl font-bold" style={{ color: "var(--text)" }}>
            Who I Am
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-5"
          >
            <p className="text-lg leading-relaxed" style={{ color: "var(--text)" }}>
              Hi, I&apos;m{" "}
              <span style={{ color: "var(--accent)" }} className="font-semibold">
                Nguyen Thuan
              </span>
              , a Frontend Developer with a passion for building polished, performant web
              experiences.
            </p>
            <p className="leading-relaxed" style={{ color: "var(--muted)" }}>
              Frontend Developer with 3+ years building HubSpot CMS themes and modern web apps
              with React &amp; Next.js. I specialize in translating designs into interactive
              interfaces — from GSAP animations to full-stack Next.js applications.
            </p>
            <p className="leading-relaxed" style={{ color: "var(--muted)" }}>
              I care about clean architecture, code quality (ESLint, Prettier, Husky), and shipping
              products that are fast and maintainable.
            </p>

            <div className="pt-4">
              <a
                href="mailto:tanthuan.pm@gmail.com"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200"
                style={{ background: "var(--accent)", color: "#fff" }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "var(--accent-hover)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "var(--accent)")}
              >
                Get in touch →
              </a>
            </div>
          </motion.div>

          {/* Highlights */}
          <div className="space-y-5">
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex gap-4 p-5 rounded-xl transition-all duration-200"
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.borderColor = "rgba(99,102,241,0.3)")
                }
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
              >
                <div
                  className="shrink-0 w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ background: "rgba(99,102,241,0.12)" }}
                >
                  <item.icon size={20} style={{ color: "var(--accent)" }} />
                </div>
                <div>
                  <h3 className="font-semibold mb-1" style={{ color: "var(--text)" }}>
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
