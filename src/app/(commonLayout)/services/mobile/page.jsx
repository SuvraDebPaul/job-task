// app/services/mobile/page.jsx
import Container from "@/components/Container";
import Link from "next/link";
import { FiSmartphone, FiCheckCircle } from "react-icons/fi";

export default function MobileAppsPage() {
  return (
    <div className="bg-base-100 min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary/5 to-base-100 border-b border-base-200">
        <Container className="py-20 md:py-28">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="p-4 bg-primary/10 rounded-xl text-primary">
                <FiSmartphone size={32} />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
                Mobile App Development
              </h1>
            </div>
            <p className="text-xl md:text-2xl text-base-content/80 leading-relaxed mb-8">
              We create high-performance, user-friendly mobile applications for
              iOS and Android that engage users and deliver real business value.
            </p>
            <Link href="/contact" className="btn btn-primary btn-lg px-10">
              Start Your App Project →
            </Link>
          </div>
        </Container>
      </section>

      {/* Features / Benefits */}
      <Container className="py-16 md:py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          What Makes Our Mobile Apps Stand Out
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Cross-Platform or Native",
              desc: "React Native, Flutter, Swift/Kotlin — we choose the best fit for performance vs development speed.",
            },
            {
              title: "Intuitive User Experience",
              desc: "Smooth animations, gesture support, offline capabilities, and platform-specific design patterns.",
            },
            {
              title: "Push Notifications & Analytics",
              desc: "Engage users with smart notifications and gain deep insights with Firebase / Mixpanel integration.",
            },
            {
              title: "App Store Ready",
              desc: "Complete submission support, icon & splash screen design, TestFlight / beta testing coordination.",
            },
            {
              title: "Secure & Performant",
              desc: "Data encryption, secure authentication, optimized battery & memory usage.",
            },
            {
              title: "Post-Launch Support",
              desc: "Bug fixes, updates for new OS versions, performance monitoring & feature additions.",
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
            Our Mobile Development Process
          </h2>
          <div className="grid md:grid-cols-4 gap-6 text-center relative">
            {[
              {
                step: "1",
                title: "Ideation",
                desc: "Concept validation, user stories, competitor analysis",
              },
              {
                step: "2",
                title: "Design & Prototype",
                desc: "UI/UX flows, interactive prototypes",
              },
              {
                step: "3",
                title: "Development & Testing",
                desc: "Agile sprints, CI/CD, device lab testing",
              },
              {
                step: "4",
                title: "Launch & Growth",
                desc: "Store submission, ASO, post-launch analytics",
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
            Ready to Bring Your App Idea to Life?
          </h2>
          <p className="text-lg text-base-content/80 mb-8 max-w-2xl mx-auto">
            Let's turn your vision into a mobile experience users will love.
          </p>
          <Link href="/contact" className="btn btn-primary btn-lg px-12">
            Get Started
          </Link>
        </Container>
      </section>
    </div>
  );
}
