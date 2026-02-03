import Link from "next/link";
import { Metadata } from "next";
import { Card } from "@/components/ui/Card";
import { Calendar, User, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog & Insights | Cognitech Digital",
  description:
    "Latest trends, updates, and success stories in education technology.",
};

const blogPosts = [
  {
    id: 1,
    title: "The Role of AI in Personalized Learning",
    excerpt:
      "Artificial Intelligence is processing vast amounts of data to create unique learning paths for students, addressing individual needs effectively.",
    date: "October 12, 2025",
    author: "Ellie Sattler",
    category: "EdTech",
    image: "bg-blue-100 dark:bg-blue-900/20",
  },
  {
    id: 2,
    title: "Cybersecurity Best Practices for Schools",
    excerpt:
      "With the rise of digital tools, schools are becoming prime targets for cyberattacks. Here is how to secure your institution's data.",
    date: "September 28, 2025",
    author: "Ian Malcolm",
    category: "Security",
    image: "bg-violet-100 dark:bg-violet-900/20",
  },
  {
    id: 3,
    title: "Case Study: Modernizing University Infrastructure",
    excerpt:
      "How a leading university reduced downtime by 99% by migrating their legacy systems to a hybrid cloud architecture.",
    date: "September 15, 2025",
    author: "Dr. Alan Grant",
    category: "Case Study",
    image: "bg-green-100 dark:bg-green-900/20",
  },
  {
    id: 4,
    title: "The Shift to Hybrid Classrooms",
    excerpt:
      "Post-pandemic education requires a flexible approach. Discover the tools making hybrid learning seamless and effective.",
    date: "August 30, 2025",
    author: "John Arnold",
    category: "Trends",
    image: "bg-orange-100 dark:bg-orange-900/20",
  },
  {
    id: 5,
    title: "Selecting the Right LMS for Your School",
    excerpt:
      "Not all Learning Management Systems are created equal. A guide to features, scalability, and user experience.",
    date: "August 10, 2025",
    author: "Ellie Sattler",
    category: "Guides",
    image: "bg-red-100 dark:bg-red-900/20",
  },
  {
    id: 6,
    title: "Future-Proofing Campus Wi-Fi",
    excerpt:
      "High-density environments need robust connectivity. Strategies for building a network that handles thousands of devices.",
    date: "July 22, 2025",
    author: "Ian Malcolm",
    category: "Infrastructure",
    image: "bg-indigo-100 dark:bg-indigo-900/20",
  },
];

export default function BlogPage() {
  return (
    <>
      <section className="py-20 bg-neutral-50 dark:bg-black border-b border-neutral-200 dark:border-neutral-800">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-5xl mb-6">
            Insights & Updates
          </h1>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
            Analysis, trends, and success stories from the intersection of
            education and technology.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white dark:bg-black">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Card
                key={post.id}
                className="flex flex-col h-full hover:border-primary/50 transition-colors overflow-hidden group"
              >
                <div
                  className={`h-48 w-full ${post.image} mb-6 flex items-center justify-center`}
                >
                  <span className="text-neutral-500 font-medium">
                    Image Placeholder
                  </span>
                </div>
                <div className="flex flex-col flex-grow px-2 pb-2">
                  <div className="flex items-center justify-between mb-3 text-xs">
                    <span className="font-semibold tracking-wider text-primary uppercase bg-primary/10 px-2 py-1 rounded-full">
                      {post.category}
                    </span>
                    <span className="text-neutral-500 flex items-center">
                      <Calendar className="w-3 h-3 mr-1" />
                      {post.date}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-neutral-900 dark:text-white mb-3 group-hover:text-primary transition-colors line-clamp-2">
                    <Link href={`/blog/${post.id}`}>{post.title}</Link>
                  </h2>
                  <p className="text-neutral-600 dark:text-neutral-400 mb-6 flex-grow line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                  <div className="mt-auto flex items-center justify-between pt-4 border-t border-neutral-100 dark:border-neutral-800">
                    <div className="flex items-center text-sm text-neutral-500 dark:text-neutral-400">
                      <User className="w-4 h-4 mr-2" />
                      {post.author}
                    </div>
                    <Link
                      href={`/blog/${post.id}`}
                      className="text-primary font-medium text-sm flex items-center hover:underline"
                    >
                      Read More <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
