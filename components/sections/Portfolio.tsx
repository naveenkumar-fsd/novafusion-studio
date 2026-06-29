"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { portfolioItems } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";

export default function Portfolio() {
  return (
    <section
      id="portfolio"
      className="py-20 md:py-28 bg-[#020617]"
      aria-labelledby="portfolio-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our Work"
          title="Projects we're"
          highlight="proud of."
          description="A selection of recent client work across design, development, and digital strategy."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioItems.map((item, i) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative rounded-3xl overflow-hidden dark-card transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={item.image}
                  alt={`${item.title} project preview`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#020617]/90 via-[#020617]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <a
                    href={item.link}
                    aria-label={`View ${item.title} project`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl gradient-button text-white text-sm font-semibold hover:opacity-95 transition-all duration-200 shadow-lg"
                  >
                    <ExternalLink className="w-4 h-4" />
                    View Project
                  </a>
                </div>
              </div>

              {/* Info */}
              <div className="p-5 relative z-10">
                <span className="text-xs font-semibold text-cyan-300 uppercase tracking-wider">
                  {item.category}
                </span>
                <h3 className="font-bold text-white text-lg mt-1">
                  {item.title}
                </h3>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-xl border border-[#334155] text-white font-semibold text-sm hover:bg-[#0F172A] hover:text-cyan-400 transition-all duration-200"
          >
            Start Your Project
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
