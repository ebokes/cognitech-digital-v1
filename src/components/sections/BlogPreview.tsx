"use client";

import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

const articles = [
  {
    title: "The Future of AI in the Classroom",
    excerpt:
      "Exploring how artificial intelligence is personalized learning paths for students.",
    date: "Oct 12, 2025",
    category: "EdTech",
  },
  {
    title: "Securing Student Data in the Cloud",
    excerpt:
      "Best practices for schools migrating their infrastructure to secure cloud platforms.",
    date: "Sep 28, 2025",
    category: "Security",
  },
  {
    title: "Digital Transformation Success Stories",
    excerpt:
      "How three leading universities revamped their IT systems for better performance.",
    date: "Sep 15, 2025",
    category: "Case Study",
  },
];

export function BlogPreview() {
  return (
    <section className="py-24 bg-white dark:bg-black" id="blog">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
              Insights & News
            </h2>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl">
              Latest updates on education technology and digital trends.
            </p>
          </div>
          <Link href="/blog">
            <Button variant="outline" className="group">
              View All Articles
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((article) => (
            <Card
              key={article.title}
              className="flex flex-col h-full hover:border-primary/50 transition-colors"
            >
              <div className="mb-4">
                <span className="text-xs font-semibold tracking-wider text-primary uppercase bg-primary/10 px-2 py-1 rounded-full">
                  {article.category}
                </span>
              </div>
              <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-3 group-hover:text-primary transition-colors">
                <Link
                  href="/blog/post-1"
                  className="hover:underline decoration-primary underline-offset-4"
                >
                  {article.title}
                </Link>
              </h3>
              <p className="text-neutral-600 dark:text-neutral-400 mb-6 flex-grow leading-relaxed">
                {article.excerpt}
              </p>
              <div className="flex items-center text-sm text-neutral-500 dark:text-neutral-500 pt-4 border-t border-neutral-100 dark:border-neutral-800">
                <Calendar className="w-4 h-4 mr-2" />
                {article.date}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
