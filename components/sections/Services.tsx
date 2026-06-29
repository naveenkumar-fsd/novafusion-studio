"use client";

import { motion } from "framer-motion";
import {
  Palette,
  Code2,
  TrendingUp,
  Megaphone,
  LucideIcon,
} from "lucide-react";
import { services } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";

const iconMap: Record<string, LucideIcon> = {
  Palette,
  Code2,
  TrendingUp,
  Megaphone,
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1 },
  }),
};

export default function Services() {
  return (
    <section
      id="services"
      className="py-20 md:py-28 bg-[#020617]"
      aria-labelledby="services-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="What We Do"
          title="Services that move"
          highlight="your business forward."
          description="From concept to launch, we offer end-to-end creative and technical solutions tailored to your goals."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.div
                key={service.title}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="group relative p-7 rounded-3xl dark-card transition-all duration-300 cursor-default overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 via-transparent to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-3xl bg-gradient-to-br from-purple-600/20 to-cyan-500/20 flex items-center justify-center mb-5 group-hover:from-purple-600 group-hover:to-cyan-500 transition-all duration-300">
                    <Icon className="w-6 h-6 text-cyan-300 group-hover:text-white transition-colors duration-300" />
                  </div>

                  <h3 className="font-bold text-white text-lg mb-2.5">
                    {service.title}
                  </h3>
                  <p className="text-[#CBD5E1] text-sm leading-relaxed">
                    {service.description}
                  </p>

                  <div className="mt-8 h-0.5 rounded-full bg-gradient-to-r from-purple-600 to-cyan-500 opacity-100" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
