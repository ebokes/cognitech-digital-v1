"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Consultation & Audit",
    description:
      "We evaluate your current IT infrastructure and identify key areas for digital transformation and improvement.",
  },
  {
    number: "02",
    title: "Strategy & Design",
    description:
      "Our experts design a tailored roadmap, selecting the right tools and platforms to meet your specific educational goals.",
  },
  {
    number: "03",
    title: "Implementation",
    description:
      "We deploy systems seamlessly with minimal disruption, ensuring all stakeholders are trained and ready.",
  },
  {
    number: "04",
    title: "Growth & Support",
    description:
      "Continuous monitoring, support, and updates ensure your technology evolves alongside your institution.",
  },
];

export function HowItWorks() {
  return (
    <section className="py-24 bg-white dark:bg-black" id="how-it-works">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-primary font-semibold tracking-wider uppercase text-sm mb-2 block">
              Our Process
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-4xl mb-6">
              A Seamless Path to Digital Transformation
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-8 max-w-lg">
              We guide institutions through every step of the journey,
              simplifying complex technology into actionable results.
            </p>
            {/* Placeholder for an image or graphic */}
            <div className="hidden lg:block w-full h-[400px] bg-neutral-100 dark:bg-neutral-900 rounded-2xl relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center text-neutral-400">
                <span className="text-sm">Process Illustration Graphic</span>
              </div>
            </div>
          </div>

          <div className="space-y-12">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex gap-6"
              >
                <div className="flex-shrink-0">
                  <span className="text-4xl font-bold text-neutral-200 dark:text-neutral-800">
                    {step.number}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {step.description}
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
