import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, PhoneCall } from "lucide-react";
import { Link } from "react-router-dom";
import productImage from "@/assets/product.png";
import SectionHeading from "@/components/SectionHeading";
import {
  featuredTankProducts,
  tankUsageTags,
} from "@/lib/products";
import { buildWhatsAppInquiryUrl } from "@/lib/whatsapp";

const viewAllProductsButton = (
  <Link
    to="/products#catalogue"
    className="cta-secondary inline-flex items-center justify-center gap-2"
  >
    View all products
    <ArrowRight className="h-4 w-4" />
  </Link>
);

const FeaturedProducts = () => {
  return (
    <section className="section-padding pt-10 sm:pt-14">
      <div className="container-max space-y-7">
        <SectionHeading
          eyebrow="Best-selling tank sizes"
          title="See the fast-moving tank sizes and prices before anything else"
          description="On mobile, buyers should reach real products and visible prices quickly. These featured sizes now appear near the top with direct WhatsApp ordering."
          action={
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={buildWhatsAppInquiryUrl({
                  note: "I want help ordering one of your best-selling water tanks.",
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-primary inline-flex items-center justify-center gap-2"
              >
                <MessageCircle className="h-4 w-4" />
                Ask about best sellers
              </a>
              <a
                href="tel:+254755618199"
                className="cta-secondary inline-flex items-center justify-center gap-2"
              >
                <PhoneCall className="h-4 w-4" />
                Call sales
              </a>
            </div>
          }
        />

        <div className="flex justify-center sm:justify-start">
          {viewAllProductsButton}
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {featuredTankProducts.map((product, index) => (
            <motion.article
              key={product.capacity}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="dark-panel relative overflow-hidden px-4 py-5 sm:px-6"
            >
              <div className="absolute -right-6 top-0 h-24 w-24 rounded-full bg-accent/20 blur-3xl" />
              <div className="absolute bottom-0 left-0 h-28 w-28 rounded-full bg-primary/20 blur-3xl" />
              <div className="relative flex h-full flex-col">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-2">
                    <div className="inline-flex items-center rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/70">
                      Best seller
                    </div>
                    <h3 className="text-4xl font-display font-semibold text-white">
                      {product.capacity}
                    </h3>
                  </div>

                  <div className="rounded-[22px] bg-white px-4 py-3 text-right text-foreground shadow-lg">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                      Price
                    </div>
                    <div className="mt-1 text-2xl font-display font-semibold">{product.price}</div>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-4 rounded-[26px] border border-white/10 bg-white/10 px-4 py-4">
                  <img
                    src={productImage}
                    alt={`${product.capacity} water tank`}
                    className="h-24 w-auto shrink-0 object-contain sm:h-28"
                  />
                  <div className="min-w-0">
                    <p className="text-sm leading-6 text-white/70">{product.desc}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {tankUsageTags[product.capacity]?.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/70"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-auto grid gap-3 pt-5">
                  <a
                    href={buildWhatsAppInquiryUrl({
                      tankSize: product.capacity,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cta-primary inline-flex w-full items-center justify-center gap-2"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Order {product.capacity} on WhatsApp
                  </a>
                  <Link
                    to="/products#catalogue"
                    className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-white/80 transition-colors hover:text-white"
                  >
                    View full tank catalogue
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="flex justify-center">
          {viewAllProductsButton}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;

