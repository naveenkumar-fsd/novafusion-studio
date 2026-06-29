"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Star } from "lucide-react";
import { testimonials } from "@/lib/data";
import SectionHeader from "@/components/ui/SectionHeader";

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-20 md:py-28 bg-[#020617]"
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Client Stories"
          title="What our clients"
          highlight="say about us."
          description="Real results, real relationships. Here's what the people we've worked with think."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, i) => (
            <motion.article
              key={testimonial.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="bg-[#1E293B] rounded-3xl p-7 border border-[#334155] card-shadow hover:card-shadow-hover transition-all duration-300 flex flex-col"
              aria-label={`Testimonial from ${testimonial.name}`}
            >
              {/* Stars */}
              <div className="flex items-center gap-1 mb-4" aria-label={`${testimonial.rating} out of 5 stars`}>
                {Array.from({ length: testimonial.rating }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="w-4 h-4 text-yellow-400"
                    fill="#fbbf24"
                  />
                ))}
              </div>

              {/* Review */}
              <blockquote className="text-[#CBD5E1] text-sm leading-relaxed mb-6 flex-1">
                &ldquo;{testimonial.review}&rdquo;
              </blockquote>

              {/* Client */}
              <div className="flex items-center gap-3 pt-4 border-t border-[#334155]">
                <div className="relative w-10 h-10 rounded-full overflow-hidden bg-[#334155] flex-shrink-0">
                  <Image
                    src={testimonial.avatar}
                    alt={`${testimonial.name} avatar`}
                    fill
                    className="object-cover"
                    sizes="40px"
                    loading="lazy"
                  />
                </div>
                <div>
                  <p className="font-semibold text-white text-sm">
                    {testimonial.name}
                  </p>
                  <p className="text-[#94A3B8] text-xs">
                    {testimonial.role} · {testimonial.company}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
