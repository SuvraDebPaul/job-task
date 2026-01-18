"use client";
import React from "react";
import Link from "next/link";
import Container from "@/components/Container";

export default function CTA() {
  return (
    <section className="relative py-20 overflow-hidden bg-base-200/30">
      {/* Background gradient & shapes */}
      <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400 via-blue-500 to-purple-600 opacity-20 -z-10 animate-gradient-x"></div>

      <Container className="flex flex-col lg:flex-row items-center justify-around gap-6 text-center lg:text-left">
        {/* Text */}
        <div className="space-y-3">
          <h2 className="text-3xl md:text-4xl font-bold text-base-content">
            Ready to explore?
          </h2>
          <p className="text-base-content/70 max-w-md mx-auto lg:mx-0">
            Browse items or sign in to add your own. Discover features, new
            items, and exclusive deals.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 mt-4 lg:mt-0">
          <Link
            href="/items"
            className="Light-cyanblue transform transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Explore Items
          </Link>
          <Link
            href="/login"
            className="btn btn-outline border-primary text-primary hover:bg-primary/10 transform transition-all duration-300 hover:scale-105"
          >
            Login
          </Link>
        </div>
      </Container>

      <style jsx>{`
        @keyframes gradient-x {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 8s ease infinite;
        }
      `}</style>
    </section>
  );
}
