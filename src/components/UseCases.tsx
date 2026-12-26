import { motion } from "framer-motion";
import {
  Building2,
  CloudRain,
  GraduationCap,
  HardHat,
  Home,
  Tractor,
} from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeading from "@/components/SectionHeading";

const cases = [
  {
    icon: Home,
    title: "Residential homes",
    desc: "Everyday water storage and backup supply for homes that need cleaner buying guidance.",
  },
  {
    icon: Tractor,
    title: "Farms and agriculture",
    desc: "Reliable storage for irrigation planning, livestock use, and seasonal water management.",
  },
  {
    icon: GraduationCap,
    title: "Schools and institutions",
    desc: "Practical capacities for dormitories, washrooms, kitchens, and shared utility blocks.",
  },
  {
    icon: HardHat,
    title: "Construction projects",
    desc: "Strong on-site supply support for building teams that need consistent water access.",
  },
  {
    icon: Building2,
    title: "Commercial properties",
    desc: "A clean fit for offices, retail premises, hospitality spaces, and managed compounds.",
  },
  {
    icon: CloudRain,
    title: "Rainwater harvesting",
    desc: "Store collected water more effectively with capacities suited to home and project systems.",
  },
];

const UseCases = () => {
  return (
    <section id="use-cases" className="section-padding">
      <div className="container-max">
        <div className="grid gap-8 xl:grid-cols-[0.86fr_1.14fr]">
          <div className="dark-panel relative overflow-hidden px-6 py-7 sm:px-8 sm:py-8">
            <div className="absolute -right-8 top-0 h-28 w-28 rounded-full bg-primary/20 blur-3xl" />
            <div className="relative space-y-6">
              <SectionHeading
                eyebrow="Use cases"
                title="Built for the way water storage is actually used across Kenya"
                description="The refreshed layout now positions use cases as decision support instead of decorative filler. Buyers can quickly connect tank sizes to real environments and buying situations."
                tone="inverse"
              />

              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  "Homes and rental compounds",
                  "Schools and institutions",
                  "Farms and agro projects",
                  "Commercial and construction sites",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-[22px] border border-white/10 bg-white/10 px-4 py-4 text-sm font-medium text-white/80"
                  >
                    {item}
                  </div>
                ))}
              </div>

              <Link
                to="/products"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#baf3f7]"
              >
                See capacities and prices
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {cases.map(({ icon: Icon, title, desc }, index) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.24 }}
                transition={{ duration: 0.42, delay: index * 0.05 }}
                className="surface-panel hover-lift flex h-full flex-col rounded-[28px] px-5 py-6"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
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

export default UseCases;
