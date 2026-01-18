// app/error.jsx
"use client";

import { useEffect, useState } from "react";
import Container from "@/components/Container";
import Link from "next/link";

export default function Error({ error, reset }) {
  const [pageError, setPageError] = useState(null);
  useEffect(() => {
    // Optionally log the error to your error reporting service
    setPageError(error);
    console.error("Application error:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-base-200/40 flex items-center justify-center px-4 py-12">
      <Container className="text-center max-w-3xl">
        <div className="space-y-8 md:space-y-10">
          <h1 className="text-7xl md:text-9xl font-black tracking-tighter text-error/30">
            Oops!
          </h1>

          <div className="space-y-5">
            <h2 className="text-3xl md:text-4xl font-bold text-base-content">
              Something went wrong
            </h2>
            <p className="text-lg md:text-xl text-base-content/70 max-w-xl mx-auto leading-relaxed">
              We're having some technical difficulties right now.
              <br />
              Our team has been notified and we're working on it.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <button
              onClick={() => reset()}
              className="btn btn-primary btn-lg px-10 min-w-[180px]"
            >
              Try Again
            </button>
            <Link
              href="/"
              className="btn btn-outline btn-lg px-10 min-w-[180px]"
            >
              Return to Home
            </Link>
          </div>

          <p className="text-sm text-base-content/50 mt-12">
            <span className="font-mono text-error/70">{`${pageError}`}</span>
          </p>
        </div>
      </Container>
    </div>
  );
}
