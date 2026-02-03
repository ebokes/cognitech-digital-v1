import Link from "next/link";
import {
  Code2,
  Github,
  Linkedin,
  Twitter,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-50 border-t border-neutral-200 dark:bg-neutral-900/50 dark:border-neutral-800 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2 group">
              <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                <Code2 className="w-6 h-6 text-primary" />
              </div>
              <span className="font-bold text-xl tracking-tight text-neutral-900 dark:text-white">
                Cognitech<span className="text-primary">Digital</span>
              </span>
            </Link>
            <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed">
              Integrated IT solutions for education. Empowering institutions
              with scalable, secure, and modern technology.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-neutral-500 hover:text-primary transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-neutral-500 hover:text-primary transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-neutral-500 hover:text-primary transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links Column */}
          <div>
            <h3 className="font-semibold text-neutral-900 dark:text-white mb-4">
              Platform
            </h3>
            <ul className="space-y-2">
              {[
                { name: "Services", href: "/services" },
                { name: "How It Works", href: "/#how-it-works" },
                { name: "Partners", href: "/#partners" },
                { name: "Testimonials", href: "/#testimonials" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-neutral-600 hover:text-primary dark:text-neutral-400 dark:hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h3 className="font-semibold text-neutral-900 dark:text-white mb-4">
              Company
            </h3>
            <ul className="space-y-2">
              {[
                { name: "About Us", href: "/about" },
                { name: "Our Team", href: "/about#team" },
                { name: "Careers", href: "/careers" },
                { name: "Blog", href: "/blog" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-neutral-600 hover:text-primary dark:text-neutral-400 dark:hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="font-semibold text-neutral-900 dark:text-white mb-4">
              Contact
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-sm text-neutral-600 dark:text-neutral-400">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span>
                  123 Tech Avenue, <br />
                  Education City, ED 10001
                </span>
              </li>
              <li className="flex items-center space-x-3 text-sm text-neutral-600 dark:text-neutral-400">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <span>+1 (234) 567-890</span>
              </li>
              <li className="flex items-center space-x-3 text-sm text-neutral-600 dark:text-neutral-400">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <span>hello@cognitech.digital</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-neutral-200 dark:border-neutral-800 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-sm text-neutral-500 dark:text-neutral-500">
          <p>&copy; {currentYear} Cognitech Digital. All rights reserved.</p>
          <div className="flex space-x-6">
            <Link
              href="/privacy"
              className="hover:text-neutral-900 dark:hover:text-neutral-300 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-neutral-900 dark:hover:text-neutral-300 transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
