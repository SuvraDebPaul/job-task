"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Container from "@/components/Container";

const slides = [
  {
    title: "Build Your Career Faster",
    subtitle:
      "Find jobs, manage tasks, and grow your professional journey in one platform.",
    primary: { label: "Explore Jobs", href: "/items" },
    secondary: { label: "Get Started", href: "/register" },
  },
  {
    title: "Smart Task Management",
    subtitle:
      "Organize, track, and complete tasks with a clean and modern workflow.",
    primary: { label: "View Tasks", href: "/items" },
    secondary: { label: "Login", href: "/login" },
  },
  {
    title: "Modern Platform for Professionals",
    subtitle: "Designed with performance, security, and simplicity in mind.",
    primary: { label: "Explore Platform", href: "/items" },
    secondary: { label: "Join Now", href: "/register" },
  },
];

export default function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative overflow-hidden hero-gradient">
      {/* Glow blobs */}
      <div className="hero-glow left-[-10%] top-[-20%]" />
      <div className="hero-glow right-[-10%] bottom-[-20%] delay-2000" />

      <Container className="relative py-24">
        <div className="max-w-4xl mx-auto text-center space-y-6 transition-all duration-700">
          <h1 className="hero-title">{slides[active].title}</h1>

          <p className="hero-subtitle">{slides[active].subtitle}</p>

          <div className="flex justify-center gap-4 pt-4">
            <Link
              href={slides[active].primary.href}
              className="Light-cyanblue px-6 py-3 rounded-xl font-semibold shadow-lg hover:scale-105 transition"
            >
              {slides[active].primary.label}
            </Link>

            <Link
              href={slides[active].secondary.href}
              className="btn btn-outline border-primary text-primary hover:bg-primary hover:text-white px-6 py-3 rounded-xl transition"
            >
              {slides[active].secondary.label}
            </Link>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 pt-8">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`h-2.5 w-2.5 rounded-full transition-all ${
                  active === i
                    ? "bg-primary w-8"
                    : "bg-base-content/30 hover:bg-primary/60"
                }`}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
