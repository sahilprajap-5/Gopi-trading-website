import { Mail, Phone, MapPin } from "lucide-react";
import { useScrollReveal } from "./useScrollReveal";

export default function ContactSection() {
  const ref = useScrollReveal("up");

  return (
    <section id="contact" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div ref={ref} className="max-w-3xl mx-auto text-center space-y-6">
          <span className="text-[hsl(var(--amber-glow))] text-sm font-semibold tracking-widest uppercase">
            Get In Touch
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold leading-tight">
            Ready to Discuss Your Logistics Needs?
          </h2>
          <p className="text-muted-foreground leading-relaxed max-w-xl mx-auto">
            Whether you need cargo transportation for government projects, infrastructure materials, or industrial goods — we're here to help.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-6">
            <InfoChip icon={Mail} text="contact@gopitrading.in" />
            <InfoChip icon={MapPin} text="India · Multi-State Operations" />
          </div>

          <div className="pt-6">
            <a
              href="mailto:contact@gopitrading.in"
              className="inline-block bg-[hsl(var(--amber-glow))] text-accent-foreground px-8 py-3.5 rounded-md font-semibold hover:bg-[hsl(var(--amber-deep))] transition-colors active:scale-[0.97] transform"
            >
              Send Us a Message
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoChip({ icon: Icon, text }: { icon: typeof Mail; text: string }) {
  return (
    <div className="flex items-center gap-2.5 text-muted-foreground text-sm">
      <Icon className="w-4 h-4 text-[hsl(var(--amber-glow))]" />
      <span>{text}</span>
    </div>
  );
}
