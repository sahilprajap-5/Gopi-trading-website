import { useState } from "react";
import { Mail, MapPin, Send, CheckCircle } from "lucide-react";
import { useScrollReveal } from "./useScrollReveal";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: z.string().trim().max(20).optional(),
  message: z.string().trim().min(1, "Message is required").max(2000),
});

type ContactForm = z.infer<typeof contactSchema>;

export default function ContactSection() {
  const ref = useScrollReveal("up");
  const [form, setForm] = useState<ContactForm>({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactForm, string>>>({});
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name as keyof ContactForm]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = contactSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof ContactForm, string>> = {};
      result.error.errors.forEach((err) => {
        const key = err.path[0] as keyof ContactForm;
        if (!fieldErrors[key]) fieldErrors[key] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setSubmitted(true);
  };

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
            <InfoChip icon={Mail} text="gopitradingandtransporting@gmail.com" />
            <InfoChip icon={MapPin} text="India · Multi-State Operations" />
          </div>

          <div className="pt-6">
            <button
              onClick={() => { setOpen(true); setSubmitted(false); }}
              className="inline-block bg-[hsl(var(--amber-glow))] text-accent-foreground px-8 py-3.5 rounded-md font-semibold hover:bg-[hsl(var(--amber-deep))] transition-colors active:scale-[0.97] transform cursor-pointer"
            >
              Send Us a Message
            </button>
          </div>
        </div>
      </div>

      {/* Contact Form Modal */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <div className="relative bg-card border border-border rounded-xl shadow-2xl w-full max-w-lg p-8 animate-reveal-up">
            <button
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors text-xl leading-none"
              aria-label="Close"
            >
              ×
            </button>

            {submitted ? (
              <div className="text-center space-y-4 py-8">
                <CheckCircle className="w-14 h-14 text-green-500 mx-auto" />
                <h3 className="font-heading text-2xl font-bold">Thank You!</h3>
                <p className="text-muted-foreground">
                  We've received your message and will get back to you shortly.
                </p>
                <button
                  onClick={() => setOpen(false)}
                  className="mt-4 bg-[hsl(var(--amber-glow))] text-accent-foreground px-6 py-2.5 rounded-md font-semibold hover:bg-[hsl(var(--amber-deep))] transition-colors active:scale-[0.97] transform"
                >
                  Close
                </button>
              </div>
            ) : (
              <>
                <h3 className="font-heading text-2xl font-bold mb-1">Contact Us</h3>
                <p className="text-muted-foreground text-sm mb-6">
                  Fill in the details below and we'll reach out to you.
                </p>
                <form onSubmit={handleSubmit} className="space-y-4 text-left">
                  <Field label="Name" name="name" value={form.name} onChange={handleChange} error={errors.name} placeholder="Your full name" />
                  <Field label="Email" name="email" type="email" value={form.email} onChange={handleChange} error={errors.email} placeholder="you@example.com" />
                  <Field label="Phone (optional)" name="phone" type="tel" value={form.phone || ""} onChange={handleChange} error={errors.phone} placeholder="+91 98765 43210" />
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">Message</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Tell us about your logistics requirements..."
                      className="w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[hsl(var(--amber-glow))] resize-none"
                    />
                    {errors.message && <p className="text-destructive text-xs mt-1">{errors.message}</p>}
                  </div>
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 bg-[hsl(var(--amber-glow))] text-accent-foreground px-6 py-3 rounded-md font-semibold hover:bg-[hsl(var(--amber-deep))] transition-colors active:scale-[0.97] transform"
                  >
                    <Send className="w-4 h-4" />
                    Send Message
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

function Field({
  label, name, value, onChange, error, placeholder, type = "text",
}: {
  label: string; name: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string; placeholder?: string; type?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-foreground mb-1.5">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[hsl(var(--amber-glow))]"
      />
      {error && <p className="text-destructive text-xs mt-1">{error}</p>}
    </div>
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
