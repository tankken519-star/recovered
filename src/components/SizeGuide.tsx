import { motion } from "framer-motion";
import { Check, MessageCircle } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { buildWhatsAppInquiryUrl } from "@/lib/whatsapp";

const tanks = [
  { size: "500L", people: "1-2", use: "Small apartment", height: "85cm", diameter: "80cm" },
  { size: "1,000L", people: "2-4", use: "Standard home", height: "105cm", diameter: "100cm" },
  { size: "2,000L", people: "4-6", use: "Family home", height: "130cm", diameter: "125cm" },
  { size: "3,000L", people: "6-8", use: "Large home", height: "150cm", diameter: "140cm" },
  { size: "5,000L", people: "8-15", use: "Small business / Farm", height: "170cm", diameter: "170cm" },
  { size: "10,000L", people: "15+", use: "Commercial / Industrial", height: "210cm", diameter: "210cm" },
];

const SizeGuide = () => {
  return (
    <section id="size-guide" className="section-padding bg-secondary/40">
      <div className="container-max space-y-8">
        <div className="grid gap-8 xl:grid-cols-[0.88fr_1.12fr] xl:items-end">
          <SectionHeading
            eyebrow="Size guide"
            title="Help buyers match capacity to household or project demand"
            description="The guide is now structured as decision support, not just a table. Buyers can compare people served, common use, and dimensions before reaching out."
          />

          <div className="surface-panel rounded-[30px] px-5 py-6 sm:px-6">
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                "For homes and apartments",
                "For schools, rentals, and farms",
                "For large commercial demand",
              ].map((item) => (
                <div key={item} className="rounded-[22px] bg-background/80 px-4 py-4 text-sm font-medium text-foreground/80">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="surface-card overflow-hidden">
          <div className="grid gap-0 xl:grid-cols-[0.38fr_0.62fr]">
            <div className="gradient-navy px-6 py-7 sm:px-8">
              <div className="space-y-5">
                <div className="inline-flex items-center rounded-full border border-white/10 bg-white/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/70">
                  Quick guidance
                </div>
                <h3 className="text-3xl font-display font-semibold text-white">
                  Shortlist the right tank before you order
                </h3>
                <div className="grid gap-3">
                  {[
                    "Smaller capacities suit apartments and light domestic backup",
                    "Mid-range capacities work well for family homes and rental use",
                    "Larger tanks support institutions, farms, and heavier daily demand",
                  ].map((tip) => (
                    <div
                      key={tip}
                      className="rounded-[22px] border border-white/10 bg-white/10 px-4 py-4 text-sm leading-7 text-white/70"
                    >
                      {tip}
                    </div>
                  ))}
                </div>
                <a
                  href={buildWhatsAppInquiryUrl({
                    note: "I need help choosing the right tank size.",
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-primary inline-flex items-center justify-center gap-2"
                >
                  <MessageCircle className="h-4 w-4" />
                  Ask on WhatsApp
                </a>
              </div>
            </div>

            <div className="overflow-x-auto px-4 py-5 sm:px-6">
              <table className="min-w-[640px] w-full">
                <thead>
                  <tr className="border-b border-border/70 text-left">
                    <th className="px-3 py-4 text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                      Capacity
                    </th>
                    <th className="px-3 py-4 text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                      People served
                    </th>
                    <th className="px-3 py-4 text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                      Recommended use
                    </th>
                    <th className="px-3 py-4 text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                      Height
                    </th>
                    <th className="px-3 py-4 text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                      Diameter
                    </th>
                    <th className="px-3 py-4 text-center text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                      UV treated
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {tanks.map((tank, index) => (
                    <motion.tr
                      key={tank.size}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.32, delay: index * 0.04 }}
                      className="border-b border-border/40 last:border-b-0"
                    >
                      <td className="px-3 py-4 text-lg font-display font-semibold text-foreground">
                        {tank.size}
                      </td>
                      <td className="px-3 py-4 text-sm text-foreground/80">{tank.people}</td>
                      <td className="px-3 py-4 text-sm text-muted-foreground">{tank.use}</td>
                      <td className="px-3 py-4 text-sm text-foreground/80">{tank.height}</td>
                      <td className="px-3 py-4 text-sm text-foreground/80">{tank.diameter}</td>
                      <td className="px-3 py-4">
                        <div className="flex justify-center">
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                            <Check className="h-4 w-4" />
                          </span>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SizeGuide;
