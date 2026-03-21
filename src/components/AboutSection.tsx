import railwayImg from "@/assets/railway-logistics.jpg";
import { useScrollReveal } from "./useScrollReveal";

export default function AboutSection() {
  const sectionRef = useScrollReveal("up");
  const imgRef = useScrollReveal("right", 150);

  return (
    <section id="about" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div ref={sectionRef} className="space-y-6">
            <span className="text-[hsl(var(--amber-glow))] text-sm font-semibold tracking-widest uppercase">
              About Us
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold leading-tight">
              Organizing India's Logistics Sector Through Systems
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              GOPI Trading & Transporting is a logistics and transportation enterprise focused on providing structured, compliant cargo transportation services for government departments, PSUs, infrastructure contractors, and manufacturing companies.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our hybrid fleet model combines owned vehicles with partner operators, enabling scalable operations across multiple states while maintaining quality control and compliance at every stage.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div>
                <div className="font-heading text-2xl font-bold text-foreground">2024</div>
                <div className="text-muted-foreground text-sm">Established</div>
              </div>
              <div>
                <div className="font-heading text-2xl font-bold text-foreground">GST & MSME</div>
                <div className="text-muted-foreground text-sm">Fully Registered</div>
              </div>
            </div>
          </div>

          <div ref={imgRef} className="relative">
            <img
              src={railwayImg}
              alt="Railway cargo logistics"
              className="rounded-xl shadow-xl w-full h-80 md:h-[420px] object-cover"
            />
            <div className="absolute -bottom-4 -left-4 bg-[hsl(var(--amber-glow))] text-accent-foreground px-5 py-3 rounded-lg font-heading font-bold text-sm shadow-lg">
              DPIIT Recognized
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
