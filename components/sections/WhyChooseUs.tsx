"use client";

import { motion } from "framer-motion";
import {
  Lightbulb,
  Zap,
  Cpu,
  Smartphone,
  LucideIcon,
} from "lucide-react";
import { whyChooseUs } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";

const iconMap: Record<string, LucideIcon> = {
  Lightbulb,
  Zap,
  Cpu,
  Smartphone,
};

export default function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="py-20 md:py-28 bg-[#020617]"
      aria-labelledby="why-us-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left */}
          <div>
            <SectionHeader
              eyebrow="Why NovaFusion"
              title="Built to deliver"
              highlight="results."
              description="We combine strategic thinking with craft execution — every project is handled with care, clarity, and commitment."
              centered={false}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {whyChooseUs.map((item, i) => {
                const Icon = iconMap[item.icon];
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="p-6 rounded-3xl dark-card hover:-translate-y-1 hover:border-[#06B6D4]/30 transition-all duration-300 group"
                  >
                    <div className="w-12 h-12 rounded-3xl bg-gradient-to-br from-purple-600/20 to-cyan-500/20 flex items-center justify-center mb-4 group-hover:from-purple-600 group-hover:to-cyan-500 transition-all duration-300">
                      <Icon className="w-5 h-5 text-cyan-300 group-hover:text-white transition-colors duration-300" />
                    </div>
                    <h3 className="font-semibold text-white mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-[#CBD5E1] text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right – visual */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
            aria-hidden="true"
          >
            <div className="relative rounded-[2rem] overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#08131f] p-8 md:p-10 aspect-square flex flex-col justify-between dark-card">
              {/* Orbs */}
              <div
                className="absolute top-8 right-8 w-40 h-40 rounded-full opacity-30 pointer-events-none"
                style={{
                  background: "radial-gradient(circle, #06B6D4, transparent)",
                  filter: "blur(32px)",
                }}
              />
              <div
                className="absolute bottom-8 left-8 w-48 h-48 rounded-full opacity-20 pointer-events-none"
                style={{
                  background: "radial-gradient(circle, #7C3AED, transparent)",
                  filter: "blur(48px)",
                }}
              />

              <div className="relative z-10">
                <p className="text-cyan-200/70 text-sm font-medium uppercase tracking-widest mb-2">
                  Client Satisfaction
                </p>
                <p className="text-6xl md:text-7xl font-extrabold text-white">
                  98%
                </p>
              </div>

              <div className="relative z-10 grid grid-cols-2 gap-4">
                {[
                  { label: "Projects", value: "120+" },
                  { label: "Years Active", value: "5+" },
                  { label: "Team Members", value: "18" },
                  { label: "Awards", value: "12" },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="glassmorphism rounded-3xl p-4"
                  >
                    <p className="text-xl font-bold text-white">{s.value}</p>
                    <p className="text-[#CBD5E1] text-xs mt-0.5">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
