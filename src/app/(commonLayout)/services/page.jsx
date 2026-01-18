// app/services/page.jsx
import Container from "@/components/Container";
import Link from "next/link";
import { FaPaintBrush } from "react-icons/fa";
// import { FiCode, FiSmartphone, FiBrush, FiMegaphone } from "react-icons";
import { FiCode } from "react-icons/fi";
import { FiSmartphone } from "react-icons/fi";
import { TfiBrush } from "react-icons/tfi";
import { BsMegaphone } from "react-icons/bs";

export default function ServicesPage() {
  const services = [
    {
      title: "Web Development",
      icon: FiCode,
      description:
        "Fast, secure, and scalable websites built with modern frameworks like Next.js, React, and Tailwind CSS.",
      href: "/services/web",
      color: "secondary",
    },
    {
      title: "Mobile Apps",
      icon: FiSmartphone,
      description:
        "Native & cross-platform mobile applications for iOS and Android using React Native or Flutter.",
      href: "/services/mobile",
      color: "secondary",
    },
    {
      title: "UI/UX Design",
      icon: TfiBrush,
      description:
        "User-centered interfaces and seamless experiences that convert visitors into loyal customers.",
      href: "/services/ui",
      color: "accent",
    },
    {
      title: "Digital Marketing",
      icon: BsMegaphone,
      description:
        "Data-driven strategies including SEO, PPC, social media, and content marketing to grow your reach.",
      href: "/services/marketing",
      color: "info",
    },
  ];

  return (
    <div className="bg-base-100 min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-base-200/70 via-base-100 to-base-200 border-b border-base-300">
        <Container className="py-20 md:py-28 text-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-5">
            Our Services
          </h1>
          <p className="text-lg md:text-xl text-base-content/80 max-w-3xl mx-auto leading-relaxed">
            We deliver high-quality digital solutions tailored to your business
            goals — from stunning websites and mobile apps to intuitive designs
            and results-driven marketing.
          </p>
        </Container>
      </section>

      {/* Services Grid */}
      <Container className="py-16 md:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, i) => (
            <Link
              key={i}
              href={service.href}
              className="group card bg-base-100 border border-base-200 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
            >
              <div className="card-body p-8 text-center">
                <div
                  className={`inline-flex p-4 bg-${service.color}/10 rounded-xl text-${service.color} mb-5 mx-auto group-hover:bg-${service.color}/20 transition-colors`}
                >
                  <service.icon size={32} />
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-base-content/70">{service.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </Container>

      {/* CTA Section */}
      <section className="bg-primary/5 border-t border-primary/10 py-16 md:py-20">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-lg text-base-content/80 mb-8 max-w-2xl mx-auto">
              Let's discuss how we can help you achieve your digital goals.
            </p>
            <Link href="/contact" className="btn btn-primary btn-lg px-10">
              Get a Free Quote
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
