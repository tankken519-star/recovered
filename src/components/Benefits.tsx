import { motion } from "framer-motion";
import { BadgeCheck, Home, Layers, MessageCircle, Shield, Sun, Truck } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeading from "@/components/SectionHeading";
import { buildWhatsAppInquiryUrl } from "@/lib/whatsapp";

const benefits = [
  {
    icon: Shield,
    title: "Durable construction",
    desc: "Made from quality polyethylene for dependable long-term storage and everyday resilience.",
  },
  {
    icon: Sun,
    title: "UV treated material",
    desc: "Designed to perform in harsh Kenyan sun and reduce early wear from outdoor exposure.",
  },
  {
    icon: Layers,
    title: "Multiple capacities",
    desc: "A broad range from 1,000L to 20,000L gives buyers a cleaner path to the right size.",
  },
  {
    icon: Home,
    title: "Domestic to commercial use",
    desc: "A practical match for homes, rental compounds, institutions, farms, and business sites.",
  },
  {
    icon: Truck,
    title: "Delivery support",
    desc: "Our team helps coordinate dispatch and delivery planning so projects keep moving.",
  },
  {
    icon: BadgeCheck,
    title: "Trusted quality promise",
    desc: "Built for dependable water storage with a more professional customer journey from enquiry to order.",
  },
];

const Benefits = () => {
  return (
    <section id="benefits" className="section-padding bg-secondary/60">
      <div className="container-max">
        <div className="grid gap-8 xl:grid-cols-[0.88fr_1.12fr]">
          <div className="surface-card px-6 py-7 sm:px-8 sm:py-8">
            <SectionHeading
              eyebrow="Why choose our tanks"
              title="Reasons buyers can trust these tanks quickly and keep moving"
              description="This section is now more sales-focused: durability, climate readiness, size flexibility, and simpler ordering support are presented as practical buying reasons."
            />

            <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
              {[
                "Water storage that feels dependable for serious buyers",
                "Clear messaging for homes, rentals, schools, farms, and commercial sites",
                "A more conversion-focused path into the tank catalogue",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-[24px] border border-border/70 bg-background/70 px-4 py-4"
                >
                  <div className="mt-1 h-2.5 w-2.5 rounded-full bg-accent" />
                  <p className="text-sm leading-7 text-foreground/80">{item}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={buildWhatsAppInquiryUrl({
                  note: "I want to order a durable water tank and compare options.",
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-primary inline-flex items-center justify-center gap-2"
              >
                <MessageCircle className="h-4 w-4" />
                Order on WhatsApp
              </a>
              <Link to="/products" className="cta-secondary inline-flex items-center justify-center">
                View tank prices
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {benefits.map(({ icon: Icon, title, desc }, index) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.42, delay: index * 0.06 }}
                className="surface-panel hover-lift flex h-full flex-col rounded-[28px] px-5 py-6 sm:px-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-[0.28em] text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-display font-semibold text-foreground">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{desc}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
