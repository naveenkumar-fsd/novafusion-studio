"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

export default function Hero() {
  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden gradient-bg animate-gradient-shift"
      aria-label="Hero section"
    >
      {/* Floating blur orbs */}
      <div
        className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full opacity-20 animate-float-slow pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, #5B21B6 0%, transparent 70%)",
          filter: "blur(48px)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/3 right-1/4 w-96 h-96 rounded-full opacity-15 animate-float-medium pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, #06B6D4 0%, transparent 70%)",
          filter: "blur(64px)",
          animationDelay: "2s",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute top-1/2 right-1/3 w-48 h-48 rounded-full opacity-10 animate-float-slow pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, #a78bfa 0%, transparent 70%)",
          filter: "blur(32px)",
          animationDelay: "1s",
        }}
        aria-hidden="true"
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glassmorphism text-white/80 text-sm font-medium mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          Creative Design Agency — Est. 2019
        </motion.div>

        {/* Headline */}
        <motion.h1
          custom={0.15}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight tracking-tight mb-6"
        >
          Designing Brands{" "}
          <br className="hidden sm:block" />
          <span className="text-gradient">That People Remember.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          custom={0.3}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-base sm:text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          We help startups and businesses create modern websites, user
          experiences and digital products that stand out.
        </motion.p>

        {/* CTAs */}
        <motion.div
          custom={0.45}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={() => handleNavClick("#contact")}
            className="group inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-semibold text-base shadow-2xl shadow-purple-900/40 hover:opacity-90 hover:scale-105 transition-all duration-200"
            aria-label="Start a project with NovaFusion Studio"
          >
            Start a Project
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </button>

          <button
            onClick={() => handleNavClick("#portfolio")}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl glassmorphism text-white font-semibold text-base hover:bg-white/15 transition-all duration-200"
            aria-label="Explore our portfolio"
          >
            <Play className="w-4 h-4" />
            Explore Portfolio
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div
          custom={0.6}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto"
          aria-label="Agency statistics"
        >
          {[
            { value: "120+", label: "Projects Delivered" },
            { value: "98%", label: "Client Satisfaction" },
            { value: "5yr", label: "Experience" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl sm:text-3xl font-bold text-white">
                {stat.value}
              </p>
              <p className="text-xs sm:text-sm text-white/50 mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span className="text-white/30 text-xs">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-white/30 to-transparent" />
      </motion.div>
    </section>
  );
}
