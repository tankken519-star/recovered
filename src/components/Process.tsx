import { motion } from "framer-motion";
import { CheckCheck, MapPinned, MessageCircle, PackageCheck } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { buildWhatsAppInquiryUrl } from "@/lib/whatsapp";

const steps = [
  {
    icon: CheckCheck,
    step: "01",
    title: "Choose your tank size",
    description:
      "Pick the capacity that fits your home, rental, school, farm, or business need.",
  },
  {
    icon: MapPinned,
    step: "02",
    title: "Send your location",
    description:
      "Share where you need delivery and our team will guide you on the fastest next step.",
  },
  {
    icon: PackageCheck,
    step: "03",
    title: "Confirm and order",
    description:
      "We help you finalise the order quickly on WhatsApp or phone and arrange delivery.",
  },
];

const Process = () => {
  return (
    <section className="section-padding">
      <div className="container-max">
        <div className="grid gap-8 xl:grid-cols-[0.9fr_1.1fr] xl:items-end">
          <SectionHeading
            eyebrow="How to order"
            title="A simple 3-step ordering flow that works better on mobile"
            description="The homepage now explains buying in plain language: choose a size, confirm your location, and order directly on WhatsApp or by phone."
            action={
              <a
                href={buildWhatsAppInquiryUrl({
                  note: "Please guide me through ordering a water tank.",
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-primary inline-flex items-center justify-center gap-2"
              >
                <MessageCircle className="h-4 w-4" />
                Order in minutes
              </a>
            }
          />

          <div className="grid gap-4 md:grid-cols-3">
            {steps.map(({ icon: Icon, step, title, description }, index) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="surface-panel flex h-full flex-col justify-between rounded-[28px] px-5 py-6 sm:px-6"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-sm font-semibold uppercase tracking-[0.28em] text-muted-foreground">
                      {step}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-display font-semibold text-foreground">
                      {title}
                    </h3>
                    <p className="text-sm leading-7 text-muted-foreground">
                      {description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
