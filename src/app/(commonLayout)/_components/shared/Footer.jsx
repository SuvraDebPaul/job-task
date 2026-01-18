// components/Footer.jsx
import React from "react";
import Link from "next/link";
import Container from "@/components/Container";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-base-200/70 border-t border-base-300">
      <Container className="pt-16 pb-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-12 lg:gap-12 max-w-6xl mx-auto">
          {/* Brand + description - takes more space */}
          <div className="col-span-2 md:col-span-5">
            <Link href="/" className="inline-block">
              <h2 className="text-2xl font-bold tracking-tight text-base-content">
                Job Task
              </h2>
            </Link>
            <p className="mt-4 text-base-content/70 leading-relaxed max-w-md">
              Discover great opportunities. Simple, fast, and focused job search
              platform built with modern tools.
            </p>

            {/* Social icons - larger + better spacing */}
            <div className="mt-6 flex items-center gap-5">
              <a
                href="https://github.com/yourusername"
                target="_blank"
                rel="noopener noreferrer"
                className="text-base-content/60 hover:text-primary transition-colors duration-200 text-2xl"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>
              <a
                href="https://linkedin.com/company/jobtask"
                target="_blank"
                rel="noopener noreferrer"
                className="text-base-content/60 hover:text-primary transition-colors duration-200 text-2xl"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
              <a
                href="https://twitter.com/jobtaskapp"
                target="_blank"
                rel="noopener noreferrer"
                className="text-base-content/60 hover:text-primary transition-colors duration-200 text-2xl"
                aria-label="Twitter / X"
              >
                <FaTwitter />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-span-1 md:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-base-content/90 mb-5">
              Platform
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-base-content/70 hover:text-primary transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/jobs"
                  className="text-base-content/70 hover:text-primary transition-colors"
                >
                  Find Jobs
                </Link>
              </li>
              <li>
                <Link
                  href="/post-job"
                  className="text-base-content/70 hover:text-primary transition-colors"
                >
                  Post a Job
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-base-content/70 hover:text-primary transition-colors"
                >
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Support / Legal */}
          <div className="col-span-1 md:col-span-4">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-base-content/90 mb-5">
              Support
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/contact"
                  className="text-base-content/70 hover:text-primary transition-colors"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="text-base-content/70 hover:text-primary transition-colors"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-base-content/70 hover:text-primary transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-base-content/70 hover:text-primary transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      {/* Bottom bar - slimmer, more refined */}
      <div className="border-t border-base-300 bg-base-200/50">
        <Container className="py-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm text-base-content/60">
            <p>© {currentYear} Job Task. All rights reserved.</p>

            <div className="flex flex-wrap gap-x-6 gap-y-2 justify-center sm:justify-end">
              <Link
                href="/privacy"
                className="hover:text-primary transition-colors"
              >
                Privacy
              </Link>
              <Link
                href="/terms"
                className="hover:text-primary transition-colors"
              >
                Terms
              </Link>
              <Link
                href="/cookies"
                className="hover:text-primary transition-colors"
              >
                Cookies
              </Link>
              <span>Built with Next.js & Tailwind CSS</span>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}
