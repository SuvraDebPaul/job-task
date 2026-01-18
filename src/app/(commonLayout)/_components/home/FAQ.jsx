"use client";
import React, { useState } from "react";
import Container from "@/components/Container";
import { Plus, Minus } from "lucide-react";

export default function FAQ() {
  const faqs = [
    {
      q: "Do I need an account to view items?",
      a: "No, items and details are public. You can explore without logging in.",
    },
    {
      q: "How do I add a new item?",
      a: "Login first, then use the Add Item page. Make sure you have sufficient permissions.",
    },
    {
      q: "Where is data stored?",
      a: "Items are managed via an Express API connected to a database. All data is secure.",
    },
    {
      q: "Can I filter items by category?",
      a: "Yes! Our item page supports filters, tags, and search for easy navigation.",
    },
  ];

  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative py-20 bg-base-100">
      <Container className="text-center relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
          Frequently Asked Questions
        </h2>
        <p className="text-base-content/70 max-w-2xl mx-auto mt-2">
          Answers to the most common questions from our users.
        </p>

        <div className="mt-12 max-w-4xl mx-auto space-y-4">
          {faqs.map((f, i) => (
            <div
              key={i}
              className={`faq-card border border-base-300 rounded-2xl overflow-hidden shadow-sm transition-all duration-300 hover:shadow-xl ${
                openIndex === i ? "bg-base-200 border-primary" : "bg-base-100"
              }`}
            >
              <button
                className="w-full flex justify-between items-center p-5 text-left cursor-pointer focus:outline-none"
                onClick={() => toggle(i)}
              >
                <span className="font-medium text-base-content/90">{f.q}</span>
                <span className="ml-4">
                  {openIndex === i ? (
                    <Minus className="w-5 h-5 text-primary" />
                  ) : (
                    <Plus className="w-5 h-5 text-primary" />
                  )}
                </span>
              </button>

              <div
                className={`faq-answer text-base-content/70 px-5 pb-5 transition-max-h duration-500 ease-in-out ${
                  openIndex === i ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                {f.a}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
