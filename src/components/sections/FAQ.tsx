"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "What types of educational institutions do you work with?",
    answer:
      "We partner with K-12 schools, universities, training centers, and educational enterprises. Our solutions are scalable to fit institutions of any size.",
  },
  {
    question: "Do you offer custom software development?",
    answer:
      "Yes, we specialize in building custom learning management systems, student portals, and administrative dashboards tailored to your specific workflows.",
  },
  {
    question: "How do you ensure data security for schools?",
    answer:
      "Security is our top priority. We implement enterprise-grade encryption, regular security audits, and compliance with educational data privacy regulations (like GDPR/FERPA).",
  },
  {
    question: "Can you upgrade our existing IT infrastructure?",
    answer:
      "Absolutely. We conduct thorough audits of your current systems and provide a roadmap for modernization, whether it's cloud migration or hardware upgrades.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-neutral-50 dark:bg-black/50" id="faq">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-4xl mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-400">
            Common questions about our services and process.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-neutral-200 dark:border-neutral-800 rounded-lg bg-white dark:bg-neutral-900 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex items-center justify-between w-full p-6 text-left"
              >
                <span className="font-medium text-lg text-neutral-900 dark:text-white">
                  {faq.question}
                </span>
                <ChevronDown
                  className={cn(
                    "w-5 h-5 text-neutral-500 transition-transform duration-200",
                    openIndex === index ? "rotate-180" : "",
                  )}
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 text-neutral-600 dark:text-neutral-400 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
