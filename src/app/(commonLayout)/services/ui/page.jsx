// app/services/ui/page.jsx
import Container from "@/components/Container";
import Link from "next/link";
import { FiCheckCircle } from "react-icons/fi";
import { TfiBrush } from "react-icons/tfi";

export default function UiUxDesignPage() {
  return (
    <div className="bg-base-100 min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary/5 to-base-100 border-b border-base-200">
        <Container className="py-20 md:py-28">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="p-4 bg-primary/10 rounded-xl text-primary">
                <TfiBrush size={32} />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
                UI/UX Design
              </h1>
            </div>
            <p className="text-xl md:text-2xl text-base-content/80 leading-relaxed mb-8">
              We craft beautiful, intuitive, and conversion-focused user
              interfaces and experiences that users love and businesses succeed
              with.
            </p>
            <Link href="/contact" className="btn btn-primary btn-lg px-10">
              Start Your Design Project →
            </Link>
          </div>
        </Container>
      </section>

      {/* Features / Benefits */}
      <Container className="py-16 md:py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Our Design Capabilities
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "User Research & Personas",
              desc: "Interviews, surveys, journey mapping to understand real user needs.",
            },
            {
              title: "Wireframing & Prototyping",
              desc: "Low-fidelity to high-fidelity interactive prototypes (Figma).",
            },
            {
              title: "Visual Design System",
              desc: "Consistent typography, colors, components — scalable across products.",
            },
            {
              title: "Usability Testing",
              desc: "Real user testing, heatmaps, A/B testing to validate decisions.",
            },
            {
              title: "Accessibility-First",
              desc: "WCAG 2.1/2.2 compliant designs — inclusive for all users.",
            },
            {
              title: "Design Handoff & Dev Support",
              desc: "Developer-friendly specs, component libraries, ongoing collaboration.",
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
            Our Design Process
          </h2>
          <div className="grid md:grid-cols-4 gap-6 text-center relative">
            {[
              {
                step: "1",
                title: "Research",
                desc: "User interviews, competitive analysis",
              },
              {
                step: "2",
                title: "Strategy",
                desc: "User flows, information architecture",
              },
              {
                step: "3",
                title: "Design",
                desc: "Wireframes → high-fidelity visuals",
              },
              {
                step: "4",
                title: "Testing & Handoff",
                desc: "Usability tests, developer collaboration",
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
            Transform How Users Experience Your Product
          </h2>
          <p className="text-lg text-base-content/80 mb-8 max-w-2xl mx-auto">
            Let's create interfaces that feel effortless and drive real results.
          </p>
          <Link href="/contact" className="btn btn-primary btn-lg px-12">
            Book a Design Consultation
          </Link>
        </Container>
      </section>
    </div>
  );
}
