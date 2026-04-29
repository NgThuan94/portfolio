"use client";

import { motion } from "framer-motion";
import { Mail, GitFork, Link, ArrowUpRight } from "lucide-react";

const links = [
  {
    icon: Mail,
    label: "Email",
    value: "tanthuan.pm@gmail.com",
    href: "mailto:tanthuan.pm@gmail.com",
  },
  {
    icon: GitFork,
    label: "GitHub",
    value: "github.com/NgThuan94",
    href: "https://github.com/NgThuan94",
  },
  {
    icon: Link,
    label: "LinkedIn",
    value: "Add your LinkedIn URL",
    href: "#",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6" style={{ background: "var(--surface)" }}>
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <p className="text-sm font-medium tracking-widest uppercase mb-3" style={{ color: "var(--accent)" }}>
            Let&apos;s Talk
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ color: "var(--text)" }}>
            Get In Touch
          </h2>
          <p className="text-lg leading-relaxed" style={{ color: "var(--muted)" }}>
            I&apos;m open to new opportunities. Whether you have a project in mind or just want
            to say hi, my inbox is always open.
          </p>
        </motion.div>

        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
          {links.map((link, i) => (
            <motion.a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex flex-col items-center gap-3 p-6 rounded-2xl transition-all duration-200 group"
              style={{
                background: "var(--bg)",
                border: "1px solid var(--border)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(99,102,241,0.4)";
                e.currentTarget.style.background = "rgba(10,10,10,0.95)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border)";
                e.currentTarget.style.background = "var(--bg)";
              }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-200"
                style={{ background: "rgba(99,102,241,0.12)" }}
              >
                <link.icon size={22} style={{ color: "var(--accent)" }} />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-widest uppercase mb-1" style={{ color: "var(--muted)" }}>
                  {link.label}
                </p>
                <p className="text-sm font-medium flex items-center gap-1" style={{ color: "var(--text)" }}>
                  {link.value}
                  <ArrowUpRight
                    size={12}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ color: "var(--accent)" }}
                  />
                </p>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-sm"
          style={{ color: "var(--muted)" }}
        >
          Built with Next.js, Tailwind CSS &amp; Framer Motion &nbsp;·&nbsp; © {new Date().getFullYear()} Nguyen Thuan
        </motion.p>
      </div>
    </section>
  );
}
