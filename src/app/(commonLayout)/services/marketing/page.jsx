// app/services/marketing/page.jsx
import Container from "@/components/Container";
import Link from "next/link";
import { FiCheckCircle } from "react-icons/fi";
import { BiSolidMegaphone } from "react-icons/bi";

export default function DigitalMarketingPage() {
  return (
    <div className="bg-base-100 min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary/5 to-base-100 border-b border-base-200">
        <Container className="py-20 md:py-28">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="p-4 bg-primary/10 rounded-xl text-primary">
                <BiSolidMegaphone size={32} />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
                Digital Marketing
              </h1>
            </div>
            <p className="text-xl md:text-2xl text-base-content/80 leading-relaxed mb-8">
              Data-driven marketing strategies that increase visibility,
              generate qualified leads, and maximize ROI across multiple
              channels.
            </p>
            <Link href="/contact" className="btn btn-primary btn-lg px-10">
              Grow Your Business →
            </Link>
          </div>
        </Container>
      </section>

      {/* Features / Benefits */}
      <Container className="py-16 md:py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Our Marketing Services
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Search Engine Optimization (SEO)",
              desc: "On-page, technical, local & content SEO to rank higher and drive organic traffic.",
            },
            {
              title: "Google Ads & PPC",
              desc: "Search, Display, Shopping, Performance Max campaigns with smart bidding.",
            },
            {
              title: "Social Media Marketing",
              desc: "Organic growth + paid ads on Facebook, Instagram, LinkedIn, TikTok.",
            },
            {
              title: "Content Marketing",
              desc: "Blog strategy, video content, lead magnets, email newsletters.",
            },
            {
              title: "Analytics & Reporting",
              desc: "Google Analytics 4, Tag Manager, custom dashboards, monthly performance reviews.",
            },
            {
              title: "Conversion Rate Optimization",
              desc: "A/B testing, heatmaps, user behavior analysis to improve conversions.",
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
            Our Marketing Process
          </h2>
          <div className="grid md:grid-cols-4 gap-6 text-center relative">
            {[
              {
                step: "1",
                title: "Audit & Strategy",
                desc: "Current performance review & goal setting",
              },
              {
                step: "2",
                title: "Research & Planning",
                desc: "Keyword, audience, competitor research",
              },
              {
                step: "3",
                title: "Execution",
                desc: "Campaign setup, content creation, ad launches",
              },
              {
                step: "4",
                title: "Optimization & Reporting",
                desc: "Continuous testing, monthly insights",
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
            Ready to Scale Your Online Presence?
          </h2>
          <p className="text-lg text-base-content/80 mb-8 max-w-2xl mx-auto">
            Let's create a custom marketing plan that delivers measurable
            growth.
          </p>
          <Link href="/contact" className="btn btn-primary btn-lg px-12">
            Request Marketing Proposal
          </Link>
        </Container>
      </section>
    </div>
  );
}
