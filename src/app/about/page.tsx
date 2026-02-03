import { Metadata } from "next";
import { AboutView } from "@/components/content/AboutView";

export const metadata: Metadata = {
  title: "About Us | Cognitech Digital",
  description:
    "Learn about our mission to empower education through technology.",
};

export default function AboutPage() {
  return <AboutView />;
}
