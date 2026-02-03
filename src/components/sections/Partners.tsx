"use client";

import { motion } from "framer-motion";

const partners = [
  "EduTech Systems",
  "Smart Board Pro",
  "CloudCampus",
  "SecureNet",
  "Future Learn",
  "Global Academy",
];

export function Partners() {
  return (
    <section
      className="py-16 bg-white dark:bg-black border-y border-neutral-100 dark:border-neutral-800"
      id="partners"
    >
      <div className="container mx-auto px-4 md:px-6">
        <p className="text-center text-sm font-medium text-neutral-500 uppercase tracking-wider mb-8">
          Partnering with Industry Leaders
        </p>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-16 opacity-70 grayscale transition-all duration-500 hover:grayscale-0 hover:opacity-100">
          {partners.map((partner, index) => (
            <motion.div
              key={partner}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-xl md:text-2xl font-bold text-neutral-400 dark:text-neutral-600 select-none"
            >
              {partner}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
