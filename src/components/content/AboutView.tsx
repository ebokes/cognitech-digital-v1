"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { User, Target, Lightbulb } from "lucide-react";

const team = [
  {
    name: "Dr. Alan Grant",
    role: "Chief Executive Officer",
    bio: "Former education administrator with 15+ years of experience in EdTech.",
  },
  {
    name: "Ellie Sattler",
    role: "Head of Product",
    bio: "Passionate about creating intuitive learning interfaces for students and teachers.",
  },
  {
    name: "Ian Malcolm",
    role: "Lead Systems Architect",
    bio: "Expert in scalable infrastructure and chaotic complex systems.",
  },
  {
    name: "John Arnold",
    role: "Director of Operations",
    bio: "Ensuring smooth deployments and reliable support for all our partners.",
  },
];

export function AboutView() {
  return (
    <>
      {/* Hero */}
      <section className="py-20 bg-neutral-50 dark:bg-black border-b border-neutral-200 dark:border-neutral-800">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-5xl mb-6">
            About Cognitech Digital
          </h1>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
            We are dedicated to bridging the digital divide in education through
            innovative technology and reliable support.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-white dark:bg-black">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="flex items-center space-x-3 text-primary">
                <Target className="w-8 h-8" />
                <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">
                  Our Mission
                </h2>
              </div>
              <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
                To empower educational institutions with the technology they
                need to thrive in a digital world. We believe that every student
                and teacher deserves access to reliable, secure, and modern
                tools that enhance the learning experience.
              </p>
            </div>
            <div className="space-y-6">
              <div className="flex items-center space-x-3 text-secondary">
                <Lightbulb className="w-8 h-8" />
                <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">
                  Our Vision
                </h2>
              </div>
              <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
                A future where technology is a seamless enabler of quality
                education, removing barriers and opening new doors for
                innovation, collaboration, and academic excellence globally.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-neutral-50 dark:bg-neutral-900/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-4xl mb-4">
              Meet Our Team
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
              The experts behind our platform, committed to your success.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800 p-6 flex flex-col items-center text-center hover:border-primary/50 transition-colors">
                  <div className="w-24 h-24 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center mb-4 text-neutral-400">
                    <User className="w-12 h-12" />
                  </div>
                  <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-1">
                    {member.name}
                  </h3>
                  <span className="text-sm font-medium text-primary mb-4 block">
                    {member.role}
                  </span>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    {member.bio}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
