import { motion } from "framer-motion";
import { BadgeCheck, MessageCircle, MoveRight, PhoneCall } from "lucide-react";
import { Link } from "react-router-dom";
import productImage from "@/assets/product.png";
import SectionHeading from "@/components/SectionHeading";
import { cn } from "@/lib/utils";
import { tankProducts, tankUsageTags } from "@/lib/products";
import { buildWhatsAppInquiryUrl, QUOTE_REQUEST_WHATSAPP_NUMBER } from "@/lib/whatsapp";

type ProductsProps = {
  introPosition?: "above" | "below";
  phoneNumber?: string;
  whatsAppNumber?: string;
  deliveryAction?: "contact" | "call";
  sectionClassName?: string;
};

const DEFAULT_SALES_PHONE_NUMBER = "+254786698012";

const Products = ({
  introPosition = "above",
  phoneNumber = DEFAULT_SALES_PHONE_NUMBER,
  whatsAppNumber = QUOTE_REQUEST_WHATSAPP_NUMBER,
  deliveryAction = "contact",
  sectionClassName,
}: ProductsProps) => {
  const phoneHref = `tel:${phoneNumber}`;
  const isIntroBelow = introPosition === "below";

  const introContent = (
    <div className="grid gap-8 xl:grid-cols-[0.84fr_1.16fr] xl:items-end">
      <SectionHeading
        eyebrow="Full catalogue"
        title="Every tank size with the same prices, now arranged for faster mobile scanning"
        description="This catalogue now behaves more like a selling tool: tighter cards, clearer capacity and price hierarchy, and stronger order actions on each size."
        action={
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={buildWhatsAppInquiryUrl({
                note: "I want help choosing from your full water tank catalogue.",
                phoneNumber: whatsAppNumber,
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-primary inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="h-4 w-4" />
              Ask about any size
            </a>
            <a
              href={phoneHref}
              className="cta-secondary inline-flex items-center justify-center gap-2"
            >
              <PhoneCall className="h-4 w-4" />
              {isIntroBelow ? `Call ${phoneNumber}` : "Call sales"}
            </a>
          </div>
        }
      />

      <div className="surface-panel grid gap-3 rounded-[30px] px-4 py-5 sm:grid-cols-3 sm:px-6">
        {[
          "Price first hierarchy",
          "Capacity easy to scan",
          isIntroBelow ? `Call ${phoneNumber} for delivery guidance` : "WhatsApp order button on every card",
        ].map((item) => (
          <div
            key={item}
            className="rounded-[22px] bg-background/80 px-4 py-4 text-sm font-medium text-foreground/80"
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );

  const catalogueContent = (
    <div id="catalogue" className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {tankProducts.map((product, index) => (
        <motion.article
          key={product.capacity}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.16 }}
          transition={{ duration: 0.38, delay: index * 0.03 }}
          className="surface-panel hover-lift flex h-full flex-col rounded-[28px] px-4 py-4 sm:px-5"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                Roto tank size
              </div>
              <h3 className="mt-1 text-3xl font-display font-semibold text-foreground sm:text-[2rem]">
                {product.capacity}
              </h3>
            </div>

            <div className="rounded-[20px] bg-foreground px-3 py-2 text-right text-background shadow-lg">
              <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-background/60">
                Price
              </div>
              <div className="mt-1 text-lg font-display font-semibold">{product.price}</div>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between gap-3">
            {product.popular ? (
              <div className="inline-flex items-center gap-1 rounded-full border border-accent/20 bg-accent/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-foreground">
                <BadgeCheck className="h-3.5 w-3.5 text-accent" />
                Fast moving
              </div>
            ) : (
              <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                Visible listed price
              </div>
            )}
          </div>

          <div className="mt-4 rounded-[24px] border border-white/60 bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(244,240,232,0.9))] px-4 py-4">
            <div className="flex items-center gap-4">
              <img
                src={productImage}
                alt={`${product.capacity} water tank`}
                className="h-24 w-auto shrink-0 object-contain sm:h-28"
              />
              <div className="min-w-0">
                <p className="text-sm leading-6 text-muted-foreground">{product.desc}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {tankUsageTags[product.capacity]?.map((tag) => (
                    <span key={tag} className="detail-chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-auto grid gap-3 pt-5">
            <a
              href={buildWhatsAppInquiryUrl({
                tankSize: product.capacity,
                phoneNumber: whatsAppNumber,
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-primary inline-flex w-full items-center justify-center gap-2"
            >
              <MessageCircle className="h-4 w-4" />
              Order {product.capacity}
            </a>
            {deliveryAction === "call" ? (
              <a
                href={phoneHref}
                className="cta-secondary inline-flex w-full items-center justify-center gap-2"
              >
                <PhoneCall className="h-4 w-4" />
                Call for delivery guidance
              </a>
            ) : (
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
              >
                Need delivery guidance
                <MoveRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        </motion.article>
      ))}
    </div>
  );

  return (
    <section id="products" className={cn("section-padding pt-10", sectionClassName)}>
      <div className="container-max space-y-8">
        {isIntroBelow ? catalogueContent : introContent}
        {isIntroBelow ? introContent : catalogueContent}
      </div>
    </section>
  );
};

export default Products;

