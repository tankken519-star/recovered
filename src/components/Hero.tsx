import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, PhoneCall, ShieldCheck, Truck } from "lucide-react";
import { Link } from "react-router-dom";
import heroBg from "@/assets/hero-bg.jpg";
import heroTank from "@/assets/hero-tank.png";
import { buildWhatsAppInquiryUrl } from "@/lib/whatsapp";

const heroSignals = [
  "Starting from KSh 5,500",
  "1,000L to 20,000L",
  "Direct WhatsApp ordering",
];

const heroBenefits = [
  "Durable UV-treated tanks",
  "Fast delivery planning",
  "Clear visible prices",
  "Homes, rentals, farms, and projects",
];

const desktopHighlights = [
  { label: "Best seller", value: "2,000L", price: "KSh 11,000" },
  { label: "Popular for farms", value: "5,000L", price: "KSh 27,500" },
  { label: "High-capacity", value: "10,000L", price: "KSh 49,500" },
];

const Hero = () => {
  return (
    <section className="relative overflow-hidden px-4 pb-6 pt-24 sm:px-6 sm:pb-10 sm:pt-28 lg:px-8 lg:pb-12 lg:pt-32">
      <div className="absolute inset-0 hidden lg:block">
        <div className="absolute left-0 top-0 h-[520px] w-[520px] rounded-full bg-primary/10 blur-[130px]" />
        <div className="absolute bottom-0 right-0 h-[440px] w-[440px] rounded-full bg-accent/10 blur-[140px]" />
      </div>

      <div className="container-max relative">
        <div className="grid gap-5 lg:grid-cols-[0.92fr_1.08fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="relative min-h-[560px] overflow-hidden rounded-[34px] border border-white/10 bg-[linear-gradient(180deg,#08262b_0%,#0a2b31_55%,#0e3740_100%)] shadow-[0_30px_90px_-50px_rgba(9,34,41,0.85)] lg:min-h-[640px]"
          >
            <img
              src={heroBg}
              alt="Water storage tanks in a Kenyan compound"
              className="absolute inset-0 h-full w-full object-cover lg:hidden"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,14,17,0.2),rgba(5,20,24,0.82)_45%,rgba(7,25,29,0.96)_100%)] lg:bg-[linear-gradient(180deg,rgba(255,255,255,0.04),transparent_30%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(24,174,186,0.22),_transparent_42%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,17,20,0.18),rgba(4,17,20,0.02))] backdrop-blur-[1px] lg:hidden" />

            <div className="relative z-10 flex h-full flex-col justify-between px-5 pb-5 pt-20 sm:px-7 sm:pb-7 sm:pt-24 lg:px-9 lg:pb-9 lg:pt-10">
              <div className="space-y-5 lg:max-w-[34rem]">
                <div className="inline-flex items-center rounded-full border border-white/10 bg-white/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.28em] text-white/70">
                  Water tanks delivered in Kenya
                </div>

                <div className="space-y-4">
                  <h1 className="max-w-3xl text-[2.35rem] font-display font-semibold leading-[1.04] text-white sm:text-5xl lg:text-[4.1rem]">
                    Affordable water tanks delivered fast.
                  </h1>
                  <p className="max-w-2xl text-base leading-7 text-white/75 sm:text-lg">
                    Strong roto tanks for homes, rentals, farms, schools, and business sites. See prices quickly, choose a size, and order on WhatsApp or call our team.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {heroSignals.map((signal) => (
                    <span
                      key={signal}
                      className="inline-flex rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/70"
                    >
                      {signal}
                    </span>
                  ))}
                </div>

                <div className="rounded-[28px] border border-white/10 bg-white/10 p-4 shadow-lg backdrop-blur-md sm:max-w-[24rem]">
                  <div className="text-xs font-semibold uppercase tracking-[0.24em] text-white/60">
                    Starting price
                  </div>
                  <div className="mt-2 text-4xl font-display font-semibold text-white">
                    KSh 5,500
                  </div>
                  <p className="mt-2 text-sm leading-6 text-white/70">
                    Clear product prices with direct WhatsApp and phone ordering support.
                  </p>
                </div>

                <div className="grid gap-3 sm:max-w-[32rem] sm:grid-cols-2">
                  <a
                    href={buildWhatsAppInquiryUrl({
                      note: "I want to order a water tank from the homepage.",
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cta-primary inline-flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Order on WhatsApp
                  </a>
                  <a
                    href="tel:+254786698012"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition duration-300 hover:bg-white/20"
                  >
                    <PhoneCall className="h-4 w-4" />
                    Call now
                  </a>
                  <Link
                    to="/products"
                    className="cta-secondary inline-flex items-center justify-center gap-2 sm:col-span-2"
                  >
                    View Products
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                <div className="flex items-center gap-2 text-sm font-medium text-white/70">
                  <span>See best-selling sizes below</span>
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:max-w-[36rem]">
                {heroBenefits.map((item, index) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-[22px] border border-white/10 bg-white/10 px-4 py-3.5 backdrop-blur-md"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-accent">
                      {index % 2 === 0 ? <ShieldCheck className="h-4 w-4" /> : <Truck className="h-4 w-4" />}
                    </div>
                    <span className="text-sm font-medium text-white/75">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.62, delay: 0.06, ease: "easeOut" }}
            className="hidden gap-5 lg:grid"
          >
            <div className="surface-panel grid-fade relative overflow-hidden rounded-[34px] px-7 py-7">
              <div className="grid gap-6 xl:grid-cols-[0.52fr_0.48fr] xl:items-center">
                <div className="space-y-4">
                  <div className="inline-flex items-center rounded-full border border-primary/10 bg-primary/5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-primary">
                    Fast-moving sizes
                  </div>
                  <h2 className="text-3xl font-display font-semibold leading-tight text-foreground">
                    Buyers can compare prices and move to action faster.
                  </h2>
                  <p className="text-sm leading-7 text-muted-foreground">
                    The homepage now leads with products, visible price signals, and strong contact action instead of making buyers hunt for what matters.
                  </p>
                  <div className="space-y-3">
                    {desktopHighlights.map((item) => (
                      <div
                        key={item.value}
                        className="flex items-center justify-between rounded-[24px] border border-border/70 bg-background/80 px-4 py-3.5"
                      >
                        <div>
                          <div className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                            {item.label}
                          </div>
                          <div className="mt-1 text-xl font-display font-semibold text-foreground">
                            {item.value}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                            Price
                          </div>
                          <div className="mt-1 text-lg font-display font-semibold text-foreground">
                            {item.price}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <div className="absolute inset-0 rounded-[30px] bg-[linear-gradient(180deg,rgba(9,77,86,0.14),rgba(255,162,0,0.12))]" />
                  <div className="relative flex min-h-[420px] items-center justify-center overflow-hidden rounded-[30px] border border-white/60 bg-[linear-gradient(180deg,rgba(255,255,255,0.92),rgba(244,240,232,0.95))]">
                    <img
                      src={heroBg}
                      alt="Water storage setup"
                      className="absolute inset-0 h-full w-full object-cover opacity-10"
                    />
                    <div className="absolute bottom-8 left-1/2 h-12 w-[70%] -translate-x-1/2 rounded-full bg-primary/10 blur-2xl" />
                    <img
                      src={heroTank}
                      alt="Roto water tank"
                      className="relative z-10 h-[320px] w-auto object-contain drop-shadow-[0_24px_44px_rgba(10,32,38,0.3)]"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-4 xl:grid-cols-3">
              {[
                "Direct WhatsApp ordering",
                "Call support for faster decisions",
                "Clear product prices from the start",
              ].map((item) => (
                <div
                  key={item}
                  className="surface-panel rounded-[28px] px-5 py-5 text-sm font-medium leading-7 text-foreground/80"
                >
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

