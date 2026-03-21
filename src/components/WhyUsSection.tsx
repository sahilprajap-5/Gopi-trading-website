import { ShieldCheck, Route, FileCheck, Users } from "lucide-react";
import { useScrollReveal } from "./useScrollReveal";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Compliance-First Approach",
    desc: "GST registered, MSME certified, and fully compliant with all regulatory requirements for government contract execution.",
  },
  {
    icon: Route,
    title: "Hybrid Fleet Model",
    desc: "Owned vehicles for core operations combined with partner fleet for scalability — flexibility without over-capitalization.",
  },
  {
    icon: FileCheck,
    title: "Process-Driven Documentation",
    desc: "Systematic documentation, delivery tracking, and compliance reporting with standardized protocols at every stage.",
  },
  {
    icon: Users,
    title: "Government-Ready Operations",
    desc: "Active on GeM, CPPP, and state procurement portals with established experience in tender-based logistics.",
  },
];

export default function WhyUsSection() {
  const headerRef = useScrollReveal("up");

  return (
    <section id="why-us" className="py-24 md:py-32 bg-surface-dark">
      <div className="container mx-auto px-6">
        <div ref={headerRef} className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-[hsl(var(--amber-glow))] text-sm font-semibold tracking-widest uppercase">
            Why Choose Us
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold leading-tight mt-3 text-[hsl(var(--surface-dark-foreground))]">
            Built for Government & Infrastructure Logistics
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {reasons.map((r, i) => (
            <ReasonCard key={r.title} reason={r} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ReasonCard({ reason, index }: { reason: typeof reasons[0]; index: number }) {
  const ref = useScrollReveal(index % 2 === 0 ? "left" : "right", 80 * index);
  const Icon = reason.icon;
  return (
    <div
      ref={ref}
      className="flex gap-5 p-6 rounded-xl bg-white/5 border border-white/8 hover:bg-white/8 transition-colors duration-300"
    >
      <div className="w-10 h-10 rounded-full bg-[hsl(var(--amber-glow)/0.15)] flex items-center justify-center shrink-0 mt-0.5">
        <Icon className="w-5 h-5 text-[hsl(var(--amber-glow))]" />
      </div>
      <div>
        <h3 className="font-heading font-semibold text-[hsl(var(--surface-dark-foreground))] mb-1.5">{reason.title}</h3>
        <p className="text-white/55 text-sm leading-relaxed">{reason.desc}</p>
      </div>
    </div>
  );
}
