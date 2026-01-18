import Container from "@/components/Container";
import {
  Rocket,
  ShieldCheck,
  Server,
  Smartphone,
  Layers,
  Cloud,
} from "lucide-react";

const features = [
  {
    title: "Fast & Modern",
    desc: "Next.js App Router with clean, scalable architecture.",
    icon: Rocket,
  },
  {
    title: "Secure Auth",
    desc: "Cookie-based login with protected routes.",
    icon: ShieldCheck,
  },
  {
    title: "Express API",
    desc: "Items fetched from a lightweight Node server.",
    icon: Server,
  },
  {
    title: "Responsive UI",
    desc: "DaisyUI + Tailwind for rapid styling.",
    icon: Smartphone,
  },
  {
    title: "Reusable Components",
    desc: "Modular sections for easy future expansion.",
    icon: Layers,
  },
  {
    title: "Deploy Ready",
    desc: "Optimized for Vercel, Render & Railway.",
    icon: Cloud,
  },
];

export default function Features() {
  return (
    <section className="relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 feature-gradient -z-10" />

      <Container className="py-20">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Powerful Features
          </h2>
          <p className="text-base-content/70">
            Everything you need to build, manage, and scale your application.
          </p>
        </div>

        {/* Feature grid */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={i} className="feature-card group">
                {/* Icon */}
                <div className="feature-icon">
                  <Icon size={22} />
                </div>

                <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>

                <p className="mt-2 text-sm text-base-content/70 leading-relaxed">
                  {f.desc}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
