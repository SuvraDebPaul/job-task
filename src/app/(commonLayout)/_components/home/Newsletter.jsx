// components/Newsletter.jsx
"use client";

import React, { useState } from "react";
import Container from "@/components/Container";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Very basic client-side validation example
    if (!email || !email.includes("@")) {
      setError(true);
      return;
    }

    setError(false);
    setSubmitted(true);

    // Reset form
    setEmail("");

    // In real app → send to your backend / Mailchimp / etc.
    console.log("Subscribed:", email);

    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section className="bg-base-100 border-base-300">
      <Container className="py-16 md:py-20">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-base-content">
            Stay Updated with the Latest
          </h2>

          <p className="mt-4 text-lg text-base-content/70 max-w-xl mx-auto leading-relaxed">
            Get exclusive updates on new products, features, design tips, and
            special offers — delivered straight to your inbox.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-10 flex flex-col sm:flex-row gap-4 justify-center max-w-lg mx-auto"
          >
            <input
              type="email"
              placeholder="your.email@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`
                input input-bordered w-full 
                focus:input-primary focus:ring-2 focus:ring-primary/30 focus:border-primary
                h-12 px-5 text-base placeholder:text-base-content/50
                transition-all duration-200
                ${error ? "input-error" : ""}
              `}
              required
              aria-invalid={error}
            />

            <button
              type="submit"
              className={`
                btn btn-primary h-12 px-8 text-base font-medium
                min-w-[140px]
                shadow-sm hover:shadow-md
                transition-all duration-200
              `}
            >
              Subscribe
            </button>
          </form>

          {/* Inline success / error message — more modern than floating toast */}
          <div className="mt-6 min-h-[24px]">
            {submitted && (
              <p className="text-sm text-success font-medium animate-fade-in">
                Thank you! You've been subscribed ✓
              </p>
            )}
            {error && (
              <p className="text-sm text-error">
                Please enter a valid email address
              </p>
            )}
          </div>

          {/* Optional tiny privacy note — builds trust */}
          <p className="mt-6 text-xs text-base-content/50">
            We respect your privacy. Unsubscribe anytime.
          </p>
        </div>
      </Container>
    </section>
  );
}
