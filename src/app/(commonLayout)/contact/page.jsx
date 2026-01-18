// app/contact/page.jsx
"use client";

import { useState } from "react";
import Container from "@/components/Container";
import { FiMail, FiPhone, FiMapPin, FiSend } from "react-icons/fi";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });

    // Simulate API call (replace with real fetch to your backend / EmailJS / etc.)
    await new Promise((resolve) => setTimeout(resolve, 1200));

    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      setStatus({
        type: "error",
        message: "Please fill in all required fields.",
      });
      setLoading(false);
      return;
    }

    // Success (in real app: send email or save to DB)
    setStatus({
      type: "success",
      message: "Thank you! Your message has been sent successfully.",
    });
    setFormData({ name: "", email: "", subject: "", message: "" });
    setLoading(false);
  };

  return (
    <div className="bg-base-100 min-h-screen">
      {/* Hero / Header */}
      <section className="bg-linear-to-br from-base-200/70 to-base-100 border-b border-base-200">
        <Container className="py-16 md:py-24 text-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-base-content mb-4">
            Get in Touch
          </h1>
          <p className="text-lg md:text-xl text-base-content/70 max-w-2xl mx-auto">
            Have a question, suggestion, or just want to say hello? We'd love to
            hear from you.
          </p>
        </Container>
      </section>

      <Container className="py-16 md:py-20">
        <div className="grid lg:grid-cols-3 gap-10 lg:gap-12">
          {/* Contact Info Cards */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-base-100 p-6 rounded-2xl shadow-sm border border-base-200 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-primary/10 rounded-xl text-primary">
                  <FiMail size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Email Us</h3>
                  <p className="text-base-content/70 mt-1">
                    support@jobtask.com
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-base-100 p-6 rounded-2xl shadow-sm border border-base-200 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-primary/10 rounded-xl text-primary">
                  <FiPhone size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Call Us</h3>
                  <p className="text-base-content/70 mt-1">+880 1234-567890</p>
                  <p className="text-sm text-base-content/50">
                    Mon–Fri, 9AM–6PM
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-base-100 p-6 rounded-2xl shadow-sm border border-base-200 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-primary/10 rounded-xl text-primary">
                  <FiMapPin size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Visit Us</h3>
                  <p className="text-base-content/70 mt-1">
                    123 Business Street, Agrabad
                    <br />
                    Chattogram, Bangladesh
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-base-100 p-8 md:p-10 rounded-2xl shadow-md border border-base-200">
              <h2 className="text-2xl md:text-3xl font-bold mb-8">
                Send us a Message
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Full Name <span className="text-error">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="input input-bordered w-full focus:input-primary"
                      placeholder="Your name"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Email Address <span className="text-error">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="input input-bordered w-full focus:input-primary"
                      placeholder="your.email@example.com"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="input input-bordered w-full focus:input-primary"
                    placeholder="How can we help you?"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Message <span className="text-error">*</span>
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="textarea textarea-bordered w-full focus:textarea-primary resize-y"
                    placeholder="Your message here..."
                    required
                  ></textarea>
                </div>

                {/* Status Message */}
                {status.message && (
                  <div
                    className={`alert ${
                      status.type === "success"
                        ? "alert-success"
                        : "alert-error"
                    }`}
                  >
                    <span>{status.message}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className={`btn btn-primary w-full md:w-auto px-10 h-12 text-base font-medium ${
                    loading ? "loading" : ""
                  }`}
                >
                  {loading ? "Sending..." : "Send Message"}
                  {!loading && <FiSend className="ml-2" />}
                </button>
              </form>
            </div>
          </div>
        </div>
      </Container>

      {/* Optional Map / Location Section */}
      <section className="bg-base-200/40 py-16 border-t border-base-300">
        <Container>
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-3">Our Location</h2>
            <p className="text-base-content/70 max-w-xl mx-auto">
              Come visit us at our office in the heart of Chattogram.
            </p>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-lg border border-base-200 max-w-5xl mx-auto h-96 bg-base-300 flex items-center justify-center">
            {/* Replace with real Google Maps iframe or static image */}
            <div className="text-center p-8">
              <FiMapPin className="mx-auto text-6xl text-primary/40 mb-4" />
              <p className="text-xl font-medium text-base-content/60">
                Interactive Map Placeholder
              </p>
              <p className="text-sm mt-2">
                Embed Google Maps or OpenStreetMap here
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Trust / Final CTA */}
      <section className="py-16 text-center">
        <Container>
          <p className="text-base-content/60 text-sm">
            We usually respond within 24–48 hours. Thank you for reaching out!
          </p>
        </Container>
      </section>
    </div>
  );
}
