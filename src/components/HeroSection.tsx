import heroImg from "@/assets/hero-logistics.jpg";
import { Truck, ShieldCheck, MapPin } from "lucide-react";

const stats = [
  { icon: Truck, value: "Multi-State", label: "Operations" },
  { icon: ShieldCheck, value: "MSME", label: "Registered" },
  { icon: MapPin, value: "GeM", label: "Portal Active" },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Fleet of cargo trucks on Indian highway"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[hsl(200,18%,8%)/0.92] via-[hsl(200,18%,8%)/0.75] to-[hsl(200,18%,8%)/0.4]" />
      </div>

      <div className="relative container mx-auto px-6 pt-32 pb-20">
        <div className="max-w-2xl space-y-8 animate-reveal-up">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/15 rounded-full px-4 py-1.5">
            <span className="w-2 h-2 rounded-full bg-[hsl(var(--amber-glow))]" />
            <span className="text-white/80 text-xs font-medium tracking-wide uppercase">
              Est. 2024 · Partnership Firm
            </span>
          </div>

          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.08] tracking-tight">
            Reliable Logistics for India's Infrastructure Growth
          </h1>

          <p className="text-white/70 text-lg md:text-xl leading-relaxed max-w-xl">
            Government & PSU focused transportation. Compliant, tender-driven operations supporting Make in India and PM Gati Shakti initiatives.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#contact"
              className="bg-[hsl(var(--amber-glow))] text-accent-foreground px-7 py-3.5 rounded-md font-semibold text-base hover:bg-[hsl(var(--amber-deep))] transition-colors active:scale-[0.97] transform text-center"
            >
              Request a Quote
            </a>
            <a
              href="#services"
              className="border border-white/25 text-white px-7 py-3.5 rounded-md font-medium text-base hover:bg-white/10 transition-colors active:scale-[0.97] transform text-center"
            >
              Our Services
            </a>
          </div>
        </div>

        {/* Stats bar */}
        <div className="mt-16 grid grid-cols-3 gap-4 max-w-lg animate-reveal-up" style={{ animationDelay: "200ms" }}>
          {stats.map(({ icon: Icon, value, label }) => (
            <div
              key={label}
              className="flex items-center gap-3 bg-white/8 backdrop-blur-sm rounded-lg p-3 border border-white/10"
            >
              <Icon className="w-5 h-5 text-[hsl(var(--amber-glow))] shrink-0" />
              <div>
                <div className="text-white font-heading font-semibold text-sm">{value}</div>
                <div className="text-white/50 text-xs">{label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
