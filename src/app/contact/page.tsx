import { ContactForm } from "@/components/sections/ContactForm";

export const metadata = {
  title: "Contact Us | Cognitech Digital",
  description:
    "Get in touch with our team for IT solutions, support, or consultation.",
};

export default function ContactPage() {
  return (
    <>
      <section className="pt-20 pb-10 bg-neutral-50 dark:bg-black border-b border-neutral-200 dark:border-neutral-800">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-5xl mb-6">
            Contact Us
          </h1>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
            We are here to answer your questions and help you transform your
            educational institution.
          </p>
        </div>
      </section>
      <ContactForm />
    </>
  );
}
