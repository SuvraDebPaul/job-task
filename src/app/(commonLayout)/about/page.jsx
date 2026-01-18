// pages/about.jsx  (or app/about/page.jsx if using App Router)
import React from "react";
import Container from "@/components/Container";
import Link from "next/link";
import Image from "next/image"; // optional: if you add a team/office image

export default function page() {
  return (
    <div className="bg-base-100 min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-base-200/50 to-base-100 py-20 md:py-28 border-b border-base-300">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-base-content mb-6">
              Connecting Talent with Opportunity — Simply and Effectively
            </h1>
            <p className="text-xl md:text-2xl text-base-content/70 max-w-3xl mx-auto leading-relaxed">
              Job Task is a modern job platform built to make finding and
              posting jobs faster, clearer, and more human.
            </p>
          </div>
        </Container>
      </section>

      {/* Mission / Story Section */}
      <section className="py-16 md:py-24">
        <Container>
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Text first on mobile, image on right on desktop */}
            <div className="space-y-6 order-2 md:order-1">
              <h2 className="text-3xl md:text-4xl font-bold text-base-content">
                Our Mission
              </h2>
              <p className="text-lg text-base-content/80 leading-relaxed">
                In a world filled with overwhelming job boards and endless
                scrolling, we set out to build something different: a clean,
                focused space where great people and great companies can connect
                without the noise.
              </p>
              <p className="text-lg text-base-content/80 leading-relaxed">
                Launched as a Next.js-powered project, Job Task combines
                simplicity with powerful features — intuitive search for job
                seekers, straightforward posting for employers, and a
                streamlined experience for everyone.
              </p>
              <p className="text-lg text-base-content/80 leading-relaxed font-medium">
                Because the best opportunities shouldn’t be hard to find.
              </p>
            </div>

            {/* Optional: replace with your image or illustration */}
            <div className="order-1 md:order-2">
              <div className="rounded-2xl overflow-hidden shadow-xl border border-base-200 bg-gradient-to-br from-primary/5 to-transparent aspect-[4/3] flex items-center justify-center">
                <div className="text-center p-8">
                  <p className="text-6xl font-black text-primary/30">
                    Job Task
                  </p>
                  <p className="mt-4 text-xl text-base-content/40">
                    Simple. Fast. Human.
                  </p>
                </div>
                {/* Or: <Image src="/about-hero.jpg" alt="Team working" width={600} height={450} className="w-full h-auto" /> */}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Values Section */}
      <section className="bg-base-200/40 py-16 md:py-24">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-base-content">
              What We Stand For
            </h2>
            <p className="mt-4 text-lg text-base-content/70 max-w-2xl mx-auto">
              Core principles that guide every feature and decision.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
            {[
              {
                title: "Simplicity",
                desc: "Clean design, fast load times, no clutter — just the jobs and tools you need.",
              },
              {
                title: "Transparency",
                desc: "Clear salary ranges, company info, and application processes — no hidden surprises.",
              },
              {
                title: "Focus on People",
                desc: "Built for real humans — job seekers and employers alike — not algorithms alone.",
              },
            ].map((value, i) => (
              <div
                key={i}
                className="bg-base-100 p-8 rounded-xl shadow-sm border border-base-200 hover:shadow-md hover:border-primary/30 transition-all duration-300"
              >
                <h3 className="text-xl font-semibold text-primary mb-4">
                  {value.title}
                </h3>
                <p className="text-base-content/80">{value.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Stats / Trust Builders */}
      <section className="py-16 md:py-20">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { num: "10K+", label: "Active Job Seekers" },
              { num: "2.5K+", label: "Job Postings" },
              { num: "95%", label: "Satisfaction Rate" },
              { num: "Next.js", label: "Powered By" },
            ].map((stat, i) => (
              <div key={i} className="space-y-2">
                <p className="text-4xl md:text-5xl font-bold text-primary">
                  {stat.num}
                </p>
                <p className="text-base-content/70 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA / Closing */}
      <section className="bg-primary/5 border-t border-primary/10 py-16 md:py-20">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-base-content mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-base-content/80 mb-8 max-w-xl mx-auto">
              Whether you're looking for your next role or your next great hire
              — Job Task is here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/jobs" className="btn btn-primary btn-lg px-10">
                Browse Jobs
              </Link>
              <Link href="/post-job" className="btn btn-outline btn-lg px-10">
                Post a Job
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
