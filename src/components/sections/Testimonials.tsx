"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { Card } from "@/components/ui/Card";

const testimonials = [
  {
    quote:
      "Cognitech Digital transformed our campus wifi infrastructure. The reliability and speed have improved student engagement significantly.",
    author: "Dr. Sarah Johnson",
    role: "Principal, Westside High School",
  },
  {
    quote:
      "Their LMS implementation was seamless. Teachers adapted quickly, and parents love the transparency it provides.",
    author: "James Peterson",
    role: "Director of Technology, Oak Valley District",
  },
  {
    quote:
      "Professional, knowledgeable, and always available. Cognitech is more than a vendor; they are a true partner in education.",
    author: "Emily Chen",
    role: "Dean of Academics, Future Tech Academy",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 bg-neutral-50 dark:bg-black/50" id="testimonials">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl font-bold tracking-tight text-center text-neutral-900 dark:text-white sm:text-4xl mb-16">
          Trusted by Educators
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full p-8 flex flex-col bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800">
                <Quote className="w-10 h-10 text-primary/20 mb-6" />
                <p className="text-neutral-700 dark:text-neutral-300 italic mb-6 flex-grow text-lg leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <div>
                  <h4 className="font-bold text-neutral-900 dark:text-white">
                    {testimonial.author}
                  </h4>
                  <span className="text-sm text-neutral-500 dark:text-neutral-400">
                    {testimonial.role}
                  </span>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
