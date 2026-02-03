"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white dark:bg-black py-20 md:py-32 lg:py-40">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-primary/5 rounded-full blur-3xl opacity-50" />
        <div className="absolute top-1/2 right-10 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-3xl opacity-30" />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 rounded-full border border-neutral-200 bg-white/50 px-3 py-1 text-sm font-medium text-neutral-800 backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-900/50 dark:text-neutral-200"
          >
            <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
            <span>Integrated IT Solutions for Education</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl font-bold tracking-tight text-neutral-900 dark:text-white md:text-6xl lg:text-7xl"
          >
            Empowering Institutions with <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Future-Ready Technology
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed"
          >
            Cognitech Digital provides secure, scalable, and innovative IT
            infrastructure tailored for schools and academic institutions. From
            digital learning platforms to comprehensive support systems.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4 pt-4"
          >
            <Link href="/services">
              <Button
                size="lg"
                className="rounded-full w-full sm:w-auto hover:scale-105 transition-transform"
              >
                Explore Services
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                variant="outline"
                size="lg"
                className="rounded-full w-full sm:w-auto hover:bg-neutral-100 dark:hover:bg-neutral-800"
              >
                Contact Our Team
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="pt-12 flex flex-wrap justify-center gap-6 md:gap-12"
          >
            {[
              "Trusted IT Partner",
              "Scalable Solutions",
              "Education Focused",
            ].map((feature) => (
              <div
                key={feature}
                className="flex items-center space-x-2 text-sm font-medium text-neutral-500 dark:text-neutral-400"
              >
                <CheckCircle2 className="w-5 h-5 text-primary" />
                <span>{feature}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
