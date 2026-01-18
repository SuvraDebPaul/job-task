// app/services/web/page.jsx  (repeat pattern for mobile, ui, marketing)
import Container from "@/components/Container";
import Link from "next/link";
import { FiCode, FiCheckCircle, FiArrowRight } from "react-icons/fi";

export default function WebDevelopmentPage() {
  return (
    <div className="bg-base-100 min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary/5 to-base-100 border-b border-base-200">
        <Container className="py-20 md:py-28">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="p-4 bg-primary/10 rounded-xl text-primary">
                <FiCode size={32} />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
                Web Development
              </h1>
            </div>
            <p className="text-xl md:text-2xl text-base-content/80 leading-relaxed mb-8">
              We build high-performance, SEO-friendly, and beautifully designed
              websites that drive results and scale with your business.
            </p>
            <Link href="/contact" className="btn btn-primary btn-lg px-10">
              Start Your Project →
            </Link>
          </div>
        </Container>
      </section>

      {/* Features / Benefits */}
      <Container className="py-16 md:py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          What You Get
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Modern Tech Stack",
              desc: "Next.js, React, Tailwind CSS, TypeScript — future-proof and blazing fast.",
            },
            {
              title: "Responsive & Accessible",
              desc: "Perfect experience on every device with WCAG-compliant design.",
            },
            {
              title: "Performance Optimized",
              desc: "Lightning-fast load times, Core Web Vitals compliant, SEO ready.",
            },
            {
              title: "Secure by Default",
              desc: "HTTPS, secure headers, input validation, and regular security audits.",
            },
            {
              title: "Custom & Scalable",
              desc: "Tailored to your needs — from landing pages to complex web apps.",
            },
            {
              title: "Ongoing Support",
              desc: "Maintenance, updates, and performance monitoring included.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-base-100 p-8 rounded-2xl border border-base-200 shadow-sm hover:shadow-md hover:border-primary/30 transition-all"
            >
              <FiCheckCircle className="text-primary text-4xl mb-5" />
              <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
              <p className="text-base-content/80">{item.desc}</p>
            </div>
          ))}
        </div>
      </Container>

      {/* Process Steps */}
      <section className="bg-base-200/40 py-16 md:py-20 border-t border-base-300">
        <Container>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Our Development Process
          </h2>
          <div className="grid md:grid-cols-4 gap-6 text-center relative">
            {[
              {
                step: "1",
                title: "Discovery",
                desc: "Requirements, goals, audience analysis",
              },
              {
                step: "2",
                title: "Design",
                desc: "Wireframes → UI/UX prototypes",
              },
              {
                step: "3",
                title: "Development",
                desc: "Clean code, testing, iterations",
              },
              {
                step: "4",
                title: "Launch & Support",
                desc: "Deployment, monitoring, updates",
              },
            ].map((step, i) => (
              <div key={i} className="relative">
                <div className="bg-primary text-white w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-5">
                  {step.step}
                </div>
                <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                <p className="text-base-content/70 text-sm">{step.desc}</p>
                {i < 3 && (
                  <div className="hidden md:block absolute top-7 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-0.5 bg-primary/30" />
                )}
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <Container>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Let's Build Something Great Together
          </h2>
          <p className="text-lg text-base-content/80 mb-8 max-w-2xl mx-auto">
            Get a free consultation and personalized proposal within 48 hours.
          </p>
          <Link href="/contact" className="btn btn-primary btn-lg px-12">
            Request a Quote
          </Link>
        </Container>
      </section>
    </div>
  );
}
