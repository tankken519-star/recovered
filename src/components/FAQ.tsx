import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import SectionHeading from "@/components/SectionHeading";
import { buildWhatsAppInquiryUrl } from "@/lib/whatsapp";

const faqs = [
  { q: "What sizes of water tanks do you offer?", a: "We offer tanks from 1,000L, 1,500L, 2,000L, 2,500L, 3,000L, 4,000L, 5,000L, 6,000L, 8,000L, 10,000L, 16,000L, up to 20,000L." },
  { q: "Are your tanks food-grade safe?", a: "Yes, all our tanks are manufactured using 100% virgin food-grade polyethylene material that is safe for storing drinking water." },
  { q: "Do you deliver nationwide?", a: "Yes, we deliver to all 47 counties across Kenya. Delivery charges vary by location. Contact us for a delivery quote." },
  { q: "What warranty do your tanks come with?", a: "All our tanks come with a manufacturer warranty of up to 10 years, covering defects in material and workmanship." },
  { q: "How do I choose the right tank size?", a: "As a general guide, a family of 4 needs about 1,000-2,000L. For farms and commercial use, 5,000-10,000L is recommended. Our team can help you decide." },
  { q: "Can I order in bulk for a project?", a: "Absolutely! We offer special bulk pricing for construction companies, NGOs, and institutional buyers. Contact us for a custom quote." },
  { q: "How do I place an order?", a: "You can order by calling us, sending a WhatsApp message, or filling out the contact form on our website. We'll confirm your order and arrange delivery." },
];

const FAQ = () => {
  return (
    <section id="faq" className="section-padding bg-secondary/40">
      <div className="container-max">
        <div className="grid gap-8 xl:grid-cols-[0.78fr_1.22fr]">
          <div className="surface-card px-6 py-7 sm:px-8 sm:py-8">
            <SectionHeading
              eyebrow="FAQs"
              title="Answering the practical questions buyers ask before placing an order"
              description="The FAQ now feels more like a support tool than a generic accordion block, helping buyers move from uncertainty to action."
              action={
                <a
                  href={buildWhatsAppInquiryUrl({
                    note: "I still have a question before ordering a water tank.",
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-primary inline-flex items-center justify-center gap-2"
                >
                  <MessageCircle className="h-4 w-4" />
                  Ask on WhatsApp
                </a>
              }
            />

            <div className="mt-8 grid gap-3">
              {[
                "Capacity guidance for homes and projects",
                "Delivery, warranty, and material safety questions",
                "Clear next steps for ordering or requesting support",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-[22px] border border-border/70 bg-background/70 px-4 py-4 text-sm leading-7 text-foreground/80"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, index) => (
                <motion.div
                  key={faq.q}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{ duration: 0.3, delay: index * 0.03 }}
                >
                  <AccordionItem
                    value={`item-${index}`}
                    className="surface-panel rounded-[24px] border px-5 sm:px-6"
                  >
                    <AccordionTrigger className="py-5 text-left font-display text-lg font-semibold text-foreground hover:no-underline">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="pb-5 text-sm leading-7 text-muted-foreground">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
