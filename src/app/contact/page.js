"use client";

import { useState } from "react";
import { Phone, MessageCircle, MapPin, Clock, Send, CheckCircle } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import company from "@/data/company";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const form = e.target;
    const data = new FormData(form);

    try {
      const res = await fetch("https://formspree.io/f/YOUR_FORMSPREE_ID", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        setSubmitted(true);
        form.reset();
      } else {
        alert("Something went wrong. Please try calling us directly.");
      }
    } catch {
      alert("Network error. Please try calling us directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-10 sm:py-14 lg:py-20 bg-plate min-h-[60vh]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Page header */}
        <ScrollReveal>
          <div className="mb-10 border-b-2 border-ink pb-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-2 h-2 bg-safety" />
              <span className="ds-label">Contact</span>
            </div>
            <h1 className="catalog-heading text-3xl sm:text-4xl lg:text-5xl">
              Contact Us
            </h1>
            <p className="text-steel text-sm max-w-lg mt-2">
              Get in touch for product enquiries, custom orders, or pricing. We respond within one business day.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Form */}
          <div className="lg:col-span-2">
            <ScrollReveal delay={100}>
              {submitted ? (
                <div className="bg-panel border border-shop-green/30 p-8 text-center">
                  <div className="w-14 h-14 bg-shop-green/10 flex items-center justify-center mx-auto mb-3">
                    <CheckCircle size={28} className="text-shop-green" />
                  </div>
                  <h2 className="font-display font-bold text-ink text-lg uppercase tracking-wide mb-2">
                    Enquiry Received
                  </h2>
                  <p className="text-steel text-sm mb-4">
                    We&apos;ll get back to you within one business day. For urgent requirements, call us directly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs font-display font-bold uppercase tracking-widest text-shop-green hover:text-safety transition-colors border-b border-shop-green/30 pb-0.5"
                  >
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  {/* Form header bar */}
                  <div className="bg-ink px-5 py-3 flex items-center justify-between">
                    <span className="font-display font-bold text-panel uppercase tracking-widest text-[11px]">
                      Enquiry Form
                    </span>
                    <span className="font-mono text-[10px] text-panel/30 uppercase tracking-wider hidden sm:block">
                      Fields marked * are required
                    </span>
                  </div>

                  <div className="bg-panel border border-t-0 border-steel-line p-6 sm:p-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                      <div>
                        <label htmlFor="name" className="ds-label block mb-1.5">
                          Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          className="w-full border border-steel-line bg-plate px-3 py-2.5 text-sm text-ink placeholder:text-steel/40 focus:border-shop-green focus:outline-none focus:ring-1 focus:ring-shop-green transition-colors font-mono"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label htmlFor="phone" className="ds-label block mb-1.5">
                          Phone
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          className="w-full border border-steel-line bg-plate px-3 py-2.5 text-sm text-ink placeholder:text-steel/40 focus:border-shop-green focus:outline-none focus:ring-1 focus:ring-shop-green transition-colors font-mono"
                          placeholder="+91 XXXXX XXXXX"
                        />
                      </div>
                    </div>

                    <div className="mb-5">
                      <label htmlFor="email" className="ds-label block mb-1.5">
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        className="w-full border border-steel-line bg-plate px-3 py-2.5 text-sm text-ink placeholder:text-steel/40 focus:border-shop-green focus:outline-none focus:ring-1 focus:ring-shop-green transition-colors font-mono"
                        placeholder="your@email.com"
                      />
                    </div>

                    <div className="mb-5">
                      <label htmlFor="product" className="ds-label block mb-1.5">
                        Product Interest
                      </label>
                      <select
                        id="product"
                        name="product"
                        className="w-full border border-steel-line bg-plate px-3 py-2.5 text-sm text-ink focus:border-shop-green focus:outline-none focus:ring-1 focus:ring-shop-green transition-colors font-mono"
                      >
                        <option value="">Select a category (optional)</option>
                        {company.categories.map((cat) => (
                          <option key={cat.slug} value={cat.name}>
                            {cat.name}
                          </option>
                        ))}
                        <option value="custom">Custom Requirement</option>
                      </select>
                    </div>

                    <div className="mb-6">
                      <label htmlFor="message" className="ds-label block mb-1.5">
                        Requirement / Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        className="w-full border border-steel-line bg-plate px-3 py-2.5 text-sm text-ink placeholder:text-steel/40 focus:border-shop-green focus:outline-none focus:ring-1 focus:ring-shop-green transition-colors resize-y"
                        placeholder="Describe your requirement, quantities, specifications..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex items-center gap-2 bg-safety px-8 py-3 text-sm font-display font-bold uppercase tracking-widest text-panel hover:bg-safety-light transition-colors disabled:opacity-50"
                    >
                      <Send size={14} />
                      {loading ? "Sending..." : "Send Enquiry"}
                    </button>
                  </div>
                </form>
              )}
            </ScrollReveal>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <ScrollReveal delay={200}>
              <div className="bg-panel border border-steel-line">
                <div className="bg-ink px-4 py-2.5">
                  <h3 className="font-display font-bold text-panel uppercase tracking-widest text-[11px]">
                    Direct Contact
                  </h3>
                </div>
                <div className="divide-y divide-steel-line">
                  {[
                    { icon: Phone, label: "Phone", href: `tel:${company.phone}`, value: company.phoneFormatted },
                    { icon: MessageCircle, label: "WhatsApp", href: company.whatsappLink, value: company.phoneFormatted, external: true },
                    { icon: MapPin, label: "Address", value: company.location },
                    { icon: Clock, label: "Business Hours", value: company.hours },
                  ].map((item) => (
                    <div key={item.label} className="p-4">
                      <div className="flex items-center gap-2.5 mb-1.5">
                        <item.icon size={12} className="text-safety shrink-0" />
                        <span className="ds-label">{item.label}</span>
                      </div>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.external ? "_blank" : undefined}
                          rel={item.external ? "noopener noreferrer" : undefined}
                          className="font-mono text-sm text-ink hover:text-shop-green transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <span className="text-sm text-ink">{item.value}</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <div className="border border-steel-line overflow-hidden">
                <iframe
                  title="Jeron Engineering Works Location"
                  src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119063.69!2d${company.mapCoordinates.lng}!3d${company.mapCoordinates.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c61aa7c4e4c1%3A0x1234567890abcdef!2sVasai%20Virar%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin`}
                  width="100%"
                  height="250"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
