import { Metadata } from "next";
import { ServicesView } from "@/components/content/ServicesView";

export const metadata: Metadata = {
  title: "Our Services | Cognitech Digital",
  description:
    "Comprehensive IT solutions for schools: LMS, Infrastructure, Security, and more.",
};

export default function ServicesPage() {
  return <ServicesView />;
}
