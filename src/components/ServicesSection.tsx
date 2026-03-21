import { Landmark, Construction, Train, Factory, FileText } from "lucide-react";
import { useScrollReveal } from "./useScrollReveal";

const services = [
  {
    icon: Landmark,
    title: "Government & PSU Logistics",
    desc: "Specialized transportation services for government departments and public sector undertakings with full compliance documentation.",
  },
  {
    icon: Construction,
    title: "Infrastructure Transport",
    desc: "Handling construction materials, heavy equipment, and infrastructure components with precise delivery scheduling.",
  },
  {
    icon: Train,
    title: "Railway Logistics",
    desc: "Expertise in transporting railway components, tracks, signaling equipment, and related infrastructure materials.",
  },
  {
    icon: Factory,
    title: "Industrial Goods Transport",
    desc: "Manufacturing inputs and finished goods transportation supporting Make in India operations across states.",
  },
  {
    icon: FileText,
    title: "Tender-Based Execution",
    desc: "Active on GeM, CPPP, and state procurement portals. Every tender executed with documented processes and accountability.",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 md:py-32 bg-surface-warm">
      <div className="container mx-auto px-6">
        <ServiceHeader />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceHeader() {
  const ref = useScrollReveal("up");
  return (
    <div ref={ref} className="max-w-xl">
      <span className="text-[hsl(var(--amber-glow))] text-sm font-semibold tracking-widest uppercase">
        Services
      </span>
      <h2 className="font-heading text-3xl md:text-4xl font-bold leading-tight mt-3">
        Comprehensive Logistics Solutions
      </h2>
      <p className="text-muted-foreground mt-4 leading-relaxed">
        From government tenders to heavy cargo, we deliver structured and reliable transportation across India.
      </p>
    </div>
  );
}

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const ref = useScrollReveal("up", 80 * index);
  const Icon = service.icon;
  return (
    <div
      ref={ref}
      className="bg-background rounded-xl p-7 shadow-sm hover:shadow-md transition-shadow duration-300 group border border-border"
    >
      <div className="w-11 h-11 rounded-lg bg-[hsl(var(--amber-glow)/0.12)] flex items-center justify-center mb-5 group-hover:bg-[hsl(var(--amber-glow)/0.2)] transition-colors">
        <Icon className="w-5 h-5 text-[hsl(var(--amber-glow))]" />
      </div>
      <h3 className="font-heading font-semibold text-lg mb-2">{service.title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed">{service.desc}</p>
    </div>
  );
}
