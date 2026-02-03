"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import {
  GraduationCap,
  Server,
  Code,
  MonitorCheck,
  ShieldCheck,
  Cloud,
} from "lucide-react";

const detailedServices = [
  {
    icon: GraduationCap,
    title: "Education Management Systems",
    description:
      "Streamline administration with custom Student Information Systems (SIS) and Learning Management Systems (LMS). We build platforms that integrate scheduling, grading, attendance, and communication into one unified interface.",
    features: [
      "Attendance Tracking",
      "Gradebook Integration",
      "Parent Portals",
      "Automated Reporting",
    ],
  },
  {
    icon: MonitorCheck,
    title: "Digital Learning Solutions",
    description:
      "Create engaging digital classrooms with interactive tools and content delivery networks. Our solutions support hybrid learning models, ensuring access to quality education from anywhere.",
    features: [
      "Virtual Classrooms",
      "Interactive Whiteboards",
      "Content Management",
      "Assessment Tools",
    ],
  },
  {
    icon: Server,
    title: "Infrastructure & Networking",
    description:
      "Robust IT infrastructure is the backbone of modern education. We design and deploy high-speed networks, secure Wi-Fi, and server solutions tailored for high-density campus environments.",
    features: [
      "High-Density Wi-Fi",
      "Server Virtualization",
      "Network Security",
      "Disaster Recovery",
    ],
  },
  {
    icon: Code,
    title: "Platform Development",
    description:
      "Need a unique solution? Our dev team builds custom software tailored to your specific pedagogical goals and operational requirements.",
    features: [
      "Custom Web Apps",
      "Mobile App Development",
      "API Integration",
      "Legacy System Modernization",
    ],
  },
  {
    icon: Cloud,
    title: "Cloud Migration Services",
    description:
      "Move your institution to the cloud for better scalability and cost-efficiency. We handle secure migrations to AWS, Azure, or Google Cloud.",
    features: [
      "Cloud Strategy",
      "Data Migration",
      "Cost Optimization",
      "Hybrid Cloud Setup",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Cybersecurity & Compliance",
    description:
      "Protect sensitive student data with enterprise-grade security. We ensure compliance with GDPR, FERPA, and other educational data privacy standards.",
    features: [
      "Threat Detection",
      "Data Encryption",
      "Compliance Audits",
      "Identity Management",
    ],
  },
];

export function ServicesView() {
  return (
    <>
      <section className="py-20 bg-neutral-50 dark:bg-black border-b border-neutral-200 dark:border-neutral-800">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-5xl mb-6">
            Our Services
          </h1>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
            Comprehensive IT solutions designed to empower educators,
            administrators, and students.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white dark:bg-black">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {detailedServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-8 flex flex-col hover:border-primary/50 transition-colors">
                  <div className="p-3 rounded-lg bg-primary/10 text-primary w-fit mb-6">
                    <service.icon className="w-8 h-8" />
                  </div>
                  <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
                    {service.title}
                  </h2>
                  <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-8 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="mt-auto">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-neutral-500 mb-4">
                      Key Features
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center text-sm text-neutral-600 dark:text-neutral-400"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
