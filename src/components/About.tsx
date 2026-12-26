import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import heroBg from "@/assets/hero-bg.jpg";
import SectionHeading from "@/components/SectionHeading";

const stats = [
  { value: "15+", label: "Years serving water storage buyers" },
  { value: "50K+", label: "Tanks supplied across different use cases" },
  { value: "47", label: "Counties reached through sales support and delivery coordination" },
];

const About = () => {
  return (
    <section id="about" className="section-padding">
      <div className="container-max">
        <div className="grid gap-8 xl:grid-cols-[0.82fr_1.18fr]">
          <div className="surface-card px-6 py-7 sm:px-8 sm:py-8">
            <SectionHeading
              eyebrow="About Roto Tanks Kenya"
              title="A more credible business story for a serious water storage supplier"
              description="The previous site treated trust like a side note. This layout gives the business more authority by clearly framing experience, service coverage, and reliability."
            />

            <div className="mt-8 space-y-4 text-sm leading-7 text-muted-foreground sm:text-base">
              <p>
                Roto Tanks Kenya has supplied roto-moulded water tanks to homes, businesses,
                schools, farms, and institutions across the country for more than 15 years.
              </p>
              <p>
                The refreshed site now presents that credibility with stronger structure, clearer
                buying cues, and a cleaner way to move from browsing to direct contact.
              </p>
              <p>
                Whether a customer needs a single tank for a home or a larger solution for a project,
                the goal is the same: dependable supply, practical guidance, and a confident buying experience.
              </p>
            </div>

            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
            >
              Talk to the team
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.22 }}
              className="relative overflow-hidden rounded-[32px] border border-border/80 bg-card shadow-[0_30px_90px_-58px_rgba(9,34,41,0.5)]"
            >
              <img
                src={heroBg}
                alt="Water storage installations in Kenya"
                className="h-[320px] w-full object-cover sm:h-[380px]"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,17,20,0.02),rgba(6,28,32,0.58))]" />
              <div className="absolute bottom-0 left-0 right-0 px-5 py-5 sm:px-6 sm:py-6">
                <div className="rounded-[24px] border border-white/10 bg-white/10 px-4 py-4 backdrop-blur-md sm:px-5">
                  <div className="text-sm font-semibold uppercase tracking-[0.24em] text-white/60">
                    Built for Kenyan buyers
                  </div>
                  <p className="mt-2 max-w-2xl text-sm leading-7 text-white/80">
                    Homes, farms, schools, and business sites all need a supplier that looks
                    professional and feels easy to trust.
                  </p>
                </div>
              </div>
            </motion.div>

            <div className="grid gap-4 md:grid-cols-3">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.value}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.38, delay: index * 0.06 }}
                  className="surface-panel rounded-[28px] px-5 py-6"
                >
                  <div className="text-3xl font-display font-semibold text-foreground">
                    {stat.value}
                  </div>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
