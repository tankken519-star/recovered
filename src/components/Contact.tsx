import { useState } from "react";
import { motion } from "framer-motion";
import { Clock3, Mail, MapPin, MessageCircle, PhoneCall, Send } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { buildWhatsAppInquiryUrl } from "@/lib/whatsapp";

const inputClasses =
  "w-full rounded-[20px] border border-border/80 bg-background/80 px-4 py-3.5 text-sm text-foreground outline-none transition duration-200 placeholder:text-muted-foreground/70 focus:border-primary/40 focus:ring-4 focus:ring-primary/10";

const Contact = () => {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    window.open(
      buildWhatsAppInquiryUrl({
        name: form.name,
        note: `Phone: ${form.phone}; Email: ${form.email || "N/A"}; Message: ${form.message}`,
      }),
      "_blank"
    );
  };

  return (
    <section id="contact" className="section-padding">
      <div className="container-max">
        <div className="grid gap-8 xl:grid-cols-[0.82fr_1.18fr]">
          <div className="dark-panel relative overflow-hidden px-6 py-7 sm:px-8 sm:py-8">
            <div className="absolute -right-8 top-0 h-28 w-28 rounded-full bg-primary/20 blur-3xl" />
            <div className="relative space-y-7">
              <SectionHeading
                eyebrow="Contact and ordering"
                title="A cleaner closing section with direct action built in"
                description="This final section now works like a real sales close: clear contact options, response expectations, and a quote form that sends straight to WhatsApp."
                tone="inverse"
              />

              <div className="grid gap-4">
                {[
                  {
                    icon: PhoneCall,
                    label: "Call sales",
                    value: "+254755618199",
                    href: "tel:+254755618199",
                  },
                  {
                    icon: MessageCircle,
                    label: "WhatsApp orders",
                    value: "+254755618199",
                    href: buildWhatsAppInquiryUrl(),
                    external: true,
                  },
                  {
                    icon: Mail,
                    label: "Email us",
                    value: "rototank15@gmail.com",
                    href: "mailto:rototank15@gmail.com",
                  },
                ].map(({ icon: Icon, label, value, href, external }) => (
                  <a
                    key={label}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-4 rounded-[24px] border border-white/10 bg-white/10 px-4 py-4 text-white transition-colors hover:bg-white/10"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-accent">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-[0.22em] text-white/50">
                        {label}
                      </div>
                      <div className="mt-1 text-sm font-medium text-white/80">{value}</div>
                    </div>
                  </a>
                ))}
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-[24px] border border-white/10 bg-white/10 px-4 py-4">
                  <div className="flex items-center gap-3">
                    <Clock3 className="h-5 w-5 text-accent" />
                    <span className="text-sm font-semibold uppercase tracking-[0.22em] text-white/50">
                      Response expectation
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-white/70">
                    Fast support during working hours for quotes, capacity advice, and delivery planning.
                  </p>
                </div>
                <div className="rounded-[24px] border border-white/10 bg-white/10 px-4 py-4">
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-accent" />
                    <span className="text-sm font-semibold uppercase tracking-[0.22em] text-white/50">
                      Base location
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-white/70">
                    Industrial Area, Nairobi, with support for delivery coordination across Kenya.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="surface-card px-5 py-6 sm:px-7 sm:py-7"
          >
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="text-sm font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                  Request a quote
                </div>
                <h3 className="mt-2 text-2xl font-display font-semibold text-foreground sm:text-3xl">
                  Send your enquiry directly to our WhatsApp line
                </h3>
              </div>
              <div className="rounded-full border border-accent/20 bg-accent/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-foreground">
                No unexpected redirects
              </div>
            </div>

            <form onSubmit={handleSubmit} className="grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-foreground">Full name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(event) => setForm({ ...form, name: event.target.value })}
                    className={inputClasses}
                    placeholder="John Kamau"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-foreground">Phone number</label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(event) => setForm({ ...form, phone: event.target.value })}
                    className={inputClasses}
                    placeholder="0700 000 000"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground">Email address</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(event) => setForm({ ...form, email: event.target.value })}
                  className={inputClasses}
                  placeholder="name@email.com"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground">What do you need?</label>
                <textarea
                  required
                  rows={6}
                  value={form.message}
                  onChange={(event) => setForm({ ...form, message: event.target.value })}
                  className={`${inputClasses} resize-none`}
                  placeholder="I am interested in buying a 2,000L tank for a family home in Nairobi..."
                />
              </div>

              <div className="grid gap-3 rounded-[24px] border border-border/80 bg-secondary/40 px-4 py-4 text-sm text-muted-foreground sm:grid-cols-2">
                <div>Use the form for price confirmation, delivery guidance, or size advice.</div>
                <div>Submitting opens WhatsApp directly with your details prefilled for a faster response.</div>
              </div>

              <button
                type="submit"
                className="cta-primary inline-flex items-center justify-center gap-2"
              >
                <Send className="h-4 w-4" />
                Send quote request
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

