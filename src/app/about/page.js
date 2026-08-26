import { Building2, Users, MapPin, Clock } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import company from "@/data/company";

export const metadata = {
  title: "About Us",
  description: `Learn about ${company.name} — founded in ${company.founded}, manufacturer and supplier of industrial caster bearings, pins, fittings, and door hardware based in ${company.location}.`,
};

export default function AboutPage() {
  return (
    <section className="py-10 sm:py-14 lg:py-20 bg-plate min-h-[60vh]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Page header */}
        <ScrollReveal>
          <div className="mb-10 border-b-2 border-ink pb-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-2 h-2 bg-safety" />
              <span className="ds-label">About</span>
            </div>
            <h1 className="catalog-heading text-3xl sm:text-4xl lg:text-5xl">
              About Jeron
            </h1>
            <p className="font-mono text-[10px] text-steel uppercase tracking-[0.15em] mt-2">
              Est. {company.founded} &middot; {company.location}
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-8">
            <ScrollReveal delay={100}>
              <div className="section-marker">
                <h2 className="font-display font-bold text-ink text-lg uppercase tracking-wide mb-3">
                  Our Story
                </h2>
                <p className="text-ink/80 text-sm leading-relaxed">
                  {company.about.story}
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="section-marker">
                <h2 className="font-display font-bold text-ink text-lg uppercase tracking-wide mb-3">
                  Manufacturing Infrastructure
                </h2>
                <p className="text-ink/80 text-sm leading-relaxed">
                  {company.about.infrastructure}
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <div className="section-marker">
                <h2 className="font-display font-bold text-ink text-lg uppercase tracking-wide mb-3">
                  Our Approach
                </h2>
                <p className="text-ink/80 text-sm leading-relaxed">
                  {company.about.approach}
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={400}>
              <div>
                <h2 className="font-display font-bold text-ink text-xs uppercase tracking-widest mb-4 pb-2 border-b border-steel-line">
                  Business Details
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-0 border border-steel-line">
                  {[
                    { label: "Business Type", value: company.businessType },
                    { label: "Ownership", value: company.ownershipType },
                    { label: "GST Registered Since", value: company.gstRegistered },
                    { label: "Employees", value: company.employees },
                    { label: "Payment Modes", value: company.paymentModes.join(", ") },
                    { label: "Shipment", value: company.shipment },
                  ].map((item, i) => (
                    <div
                      key={item.label}
                      className={`p-3 border-b border-r border-steel-line ${
                        i % 2 === 1 ? "border-r-0" : ""
                      } ${i >= 4 ? "border-b-0" : ""} bg-panel`}
                    >
                      <span className="ds-label block mb-1">{item.label}</span>
                      <span className="font-mono text-sm text-ink">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <ScrollReveal delay={200}>
              <div className="bg-panel border border-steel-line">
                <div className="bg-ink px-4 py-2.5">
                  <h3 className="font-display font-bold text-panel uppercase tracking-widest text-[11px]">
                    Key Facts
                  </h3>
                </div>
                <div className="divide-y divide-steel-line">
                  {[
                    { icon: Clock, value: `${new Date().getFullYear() - company.founded}+`, label: "Years in Operation" },
                    { icon: Users, value: company.employees, label: "Team Size" },
                    { icon: Building2, value: "5", label: "Product Categories" },
                    { icon: MapPin, value: "Vasai Virar", label: "Location" },
                  ].map((stat) => (
                    <div key={stat.label} className="flex items-center gap-3 p-4">
                      <div className="w-9 h-9 bg-ink flex items-center justify-center shrink-0">
                        <stat.icon size={16} className="text-safety" />
                      </div>
                      <div>
                        <span className="block font-display font-bold text-ink text-lg leading-none">
                          {stat.value}
                        </span>
                        <span className="ds-label block mt-0.5">
                          {stat.label}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <div className="bg-ink p-5 relative overflow-hidden">
                {/* Corner marks */}
                <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-panel/15" />
                <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-panel/15" />
                <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-panel/15" />
                <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-panel/15" />

                <span className="ds-label text-panel/40 block mb-3">Proprietor</span>
                <p className="font-display font-bold text-panel text-xl uppercase tracking-wide leading-none mb-1">
                  {company.proprietor}
                </p>
                <p className="text-panel/40 text-[10px] font-mono uppercase tracking-wider mt-2">
                  Founded by {company.founder}
                </p>
                <div className="mt-3 w-8 h-[2px] bg-safety" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
