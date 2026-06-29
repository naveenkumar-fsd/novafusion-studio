"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle, Loader2, Mail, Phone, MapPin } from "lucide-react";
import type { ContactFormData, ContactFormErrors } from "@/types";
import SectionHeader from "@/components/ui/SectionHeader";

const initialFormData: ContactFormData = {
  name: "",
  email: "",
  message: "",
};

function validateForm(data: ContactFormData): ContactFormErrors {
  const errors: ContactFormErrors = {};
  if (!data.name.trim() || data.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!data.message.trim() || data.message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters.";
  }
  return errors;
}

export default function Contact() {
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1800));
    setIsSubmitting(false);
    setIsSuccess(true);
    setFormData(initialFormData);
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-28 bg-[#020617]"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Let's build something"
          highlight="great together."
          description="Tell us about your project. We'll get back to you within 24 hours."
        />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#0F172A] to-[#111827] p-8 md:p-10 text-white mb-8 dark-card">
              <div
                className="absolute top-0 right-0 w-48 h-48 opacity-20 pointer-events-none"
                style={{
                  background: "radial-gradient(circle, #06B6D4, transparent)",
                  filter: "blur(48px)",
                }}
                aria-hidden="true"
              />
              <h3 className="text-xl font-bold mb-2 text-white">Ready to start?</h3>
              <p className="text-[#CBD5E1] text-sm leading-relaxed mb-8">
                We work with startups, scale-ups, and established brands. No
                project is too small or too ambitious.
              </p>

              <ul className="space-y-5">
                {[
                  {
                    icon: Mail,
                    label: "Email us",
                    value: "hello@novafusion.studio",
                  },
                  {
                    icon: Phone,
                    label: "Call us",
                    value: "+1 (555) 123-4567",
                  },
                  {
                    icon: MapPin,
                    label: "Visit us",
                    value: "San Francisco, CA",
                  },
                ].map(({ icon: Icon, label, value }) => (
                  <li key={label} className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl glassmorphism flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4 text-cyan-400" />
                    </div>
                    <div>
                      <p className="text-[#94A3B8] text-xs">{label}</p>
                      <p className="text-white text-sm font-medium">{value}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {isSuccess ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center py-16 px-8 rounded-3xl border border-[#334155] bg-[#111827]"
                role="alert"
                aria-live="polite"
              >
                <CheckCircle className="w-14 h-14 text-cyan-400 mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">
                  Message sent!
                </h3>
                <p className="text-[#CBD5E1] text-sm mb-6">
                  Thanks for reaching out. We&apos;ll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="px-5 py-2.5 rounded-xl gradient-button text-white text-sm font-medium hover:opacity-90 transition-opacity duration-150"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5"
                aria-label="Contact form"
              >
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-[#CBD5E1] mb-1.5"
                  >
                    Your Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    aria-required="true"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    placeholder="Alex Johnson"
                    className={`w-full px-4 py-3 rounded-3xl border text-sm text-white placeholder-[#94A3B8] outline-none transition-all duration-200 focus:ring-2 focus:ring-cyan-500/30 focus:border-cyan-400 bg-[#0F172A] border-[#334155] ${
                      errors.name
                        ? "border-red-500"
                        : "hover:border-[#475569]"
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="name-error"
                      className="mt-1.5 text-xs text-red-400"
                      role="alert"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-[#CBD5E1] mb-1.5"
                  >
                    Email Address <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    aria-required="true"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    placeholder="alex@company.com"
                    className={`w-full px-4 py-3 rounded-3xl border text-sm text-white placeholder-[#94A3B8] outline-none transition-all duration-200 focus:ring-2 focus:ring-cyan-500/30 focus:border-cyan-400 bg-[#0F172A] border-[#334155] ${
                      errors.email
                        ? "border-red-500"
                        : "hover:border-[#475569]"
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="email-error"
                      className="mt-1.5 text-xs text-red-400"
                      role="alert"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-[#CBD5E1] mb-1.5"
                  >
                    Project Brief <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    aria-required="true"
                    aria-invalid={!!errors.message}
                    aria-describedby={
                      errors.message ? "message-error" : undefined
                    }
                    placeholder="Tell us about your project, goals, and timeline..."
                    className={`w-full px-4 py-3 rounded-3xl border text-sm text-white placeholder-[#94A3B8] outline-none transition-all duration-200 focus:ring-2 focus:ring-cyan-500/30 focus:border-cyan-400 resize-none bg-[#0F172A] border-[#334155] ${
                      errors.message
                        ? "border-red-500"
                        : "hover:border-[#475569]"
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="message-error"
                      className="mt-1.5 text-xs text-red-400"
                      role="alert"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-3xl gradient-button text-white font-semibold text-sm shadow-glow hover:opacity-95 hover:scale-[1.02] transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed disabled:scale-100"
                  aria-busy={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
