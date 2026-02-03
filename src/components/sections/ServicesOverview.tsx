"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { GraduationCap, Server, Code, MonitorCheck } from "lucide-react";

const services = [
  {
    icon: GraduationCap,
    title: "Education Management Systems",
    description:
      "Comprehensive SIS and LMS platforms designed to streamline administrative workflows and enhance student engagement.",
  },
  {
    icon: MonitorCheck,
    title: "Digital Learning Solutions",
    description:
      "Interactive e-learning tools and smart classroom integrations that foster a modern, digital-first learning environment.",
  },
  {
    icon: Server,
    title: "Infrastructure & IT Support",
    description:
      "Robost network architecture, cloud migration, and 24/7 technical support to keep your institution running smoothly.",
  },
  {
    icon: Code,
    title: "Platform Development",
    description:
      "Custom software development tailored to the unique needs of your academic institution or educational enterprise.",
  },
];

export function ServicesOverview() {
  return (
    <section className="py-24 bg-neutral-50 dark:bg-black/50" id="services">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-4xl mb-4">
            Integrated Solutions for Modern Education
          </h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-400">
            We bridge the gap between education and technology, providing
            end-to-end services that empower schools to thrive.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-8 flex flex-col items-start hover:border-primary/50 transition-colors">
                <div className="p-3 rounded-lg bg-primary/10 text-primary mb-6">
                  <service.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed flex-grow">
                  {service.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
