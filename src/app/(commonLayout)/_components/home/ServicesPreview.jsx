import Link from "next/link";
import Container from "@/components/Container";
import {
  Code2,
  Smartphone,
  Palette,
  TrendingUp,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    href: "/services/web",
    label: "Web Development",
    desc: "Next.js, APIs, and clean UI architecture.",
    icon: Code2,
  },
  {
    href: "/services/mobile",
    label: "Mobile Apps",
    desc: "Cross-platform, fast, and scalable apps.",
    icon: Smartphone,
  },
  {
    href: "/services/ui",
    label: "UI / UX Design",
    desc: "Accessible, theme-aware design systems.",
    icon: Palette,
  },
  {
    href: "/services/marketing",
    label: "Digital Marketing",
    desc: "SEO, performance, and growth strategies.",
    icon: TrendingUp,
  },
];

export default function ServicesPreview() {
  return (
    <section className="relative overflow-hidden bg-base-200/30">
      {/* subtle background */}
      <div className="absolute inset-0 services-gradient -z-10" />

      <Container className="py-20">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Our Services
            </h2>
            <p className="mt-2 text-base-content/70 max-w-xl">
              From idea to launch — everything you need to build and grow.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
          >
            View all services <ArrowRight size={16} />
          </Link>
        </div>

        {/* Services Grid */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <Link
                key={s.href}
                href={s.href}
                className="service-card group rounded p-4 shadow-sm hover:-translate-y-1 transition-all duration-300 ease-in-out"
              >
                {/* Icon */}
                <div className="service-icon">
                  <Icon size={22} />
                </div>

                <h3 className="mt-4 text-lg font-semibold">{s.label}</h3>

                <p className="mt-2 text-sm text-base-content/70 leading-relaxed">
                  {s.desc}
                </p>

                {/* Arrow */}
                <div className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary">
                  Learn more
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
