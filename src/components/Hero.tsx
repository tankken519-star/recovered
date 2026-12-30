import { motion } from "framer-motion";
import { ArrowDownRight, ArrowRight, MessageCircle, PhoneCall } from "lucide-react";
import { Link } from "react-router-dom";
import heroBg from "@/assets/hero-bg.jpg";
import heroTank from "@/assets/hero-tank.png";
import { buildWhatsAppInquiryUrl } from "@/lib/whatsapp";

const Hero = () => (
  <section className="relative overflow-hidden bg-[#e9e5da] px-4 pb-8 pt-28 sm:px-6 sm:pb-12 sm:pt-32 lg:px-8 lg:pb-16">
    <div className="container-max">
      <div className="grid min-h-[650px] overflow-hidden border border-[#24251f] bg-[#f4f1e8] lg:grid-cols-[0.92fr_1.08fr]">
        <motion.div
          initial={{ opacity: 0, x: -22 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55 }}
          className="relative z-10 flex flex-col justify-between px-6 py-8 sm:px-10 sm:py-10 lg:px-12 lg:py-12"
        >
          <div>
            <div className="mb-12 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-[#d34d26]">
              <span className="h-px w-9 bg-[#d34d26]" /> Built for the way Kenya lives
            </div>
            <h1 className="max-w-2xl text-[3.3rem] font-display font-bold uppercase leading-[0.91] tracking-[-0.065em] text-[#24251f] sm:text-6xl lg:text-[5.25rem]">
              Keep life
              <br />
              <span className="text-[#d34d26]">flowing.</span>
            </h1>
            <p className="mt-7 max-w-lg text-base leading-7 text-[#57584f] sm:text-lg">
              Reliable water storage for homes, farms, schools, and growing businesses. Choose your size, see the price, and get your tank delivered.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href={buildWhatsAppInquiryUrl({ note: "I want to order a water tank." })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-[#d34d26] px-6 py-4 text-sm font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#b83b1c]"
              >
                <MessageCircle className="h-4 w-4" /> Talk to sales <ArrowRight className="h-4 w-4" />
              </a>
              <a href="tel:+254755618199" className="inline-flex items-center justify-center gap-3 border border-[#24251f] px-6 py-4 text-sm font-bold uppercase tracking-[0.08em] text-[#24251f] transition-colors hover:bg-[#24251f] hover:text-white">
                <PhoneCall className="h-4 w-4" /> Call +254755618199
              </a>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-3 border-y border-[#c9c5ba] py-5">
            <div><div className="text-2xl font-display font-bold text-[#24251f]">1k–24k</div><div className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#77776f]">Litres</div></div>
            <div className="border-x border-[#c9c5ba] pl-4 sm:pl-6"><div className="text-2xl font-display font-bold text-[#24251f]">KSh 6.5k</div><div className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#77776f]">Starting price</div></div>
            <div className="pl-4 sm:pl-6"><div className="text-xl font-display font-bold text-[#24251f] sm:text-2xl">Free</div><div className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#77776f]">Delivery countrywide</div></div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 1.025 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="relative min-h-[420px] overflow-hidden border-t border-[#24251f] bg-[#263a39] lg:min-h-full lg:border-l lg:border-t-0"
        >
          <img src={heroBg} alt="Water storage tanks at a Kenyan home" className="absolute inset-0 h-full w-full object-cover opacity-50 mix-blend-luminosity" />
          <div className="absolute inset-0 bg-gradient-to-br from-[#172826]/15 via-[#172826]/30 to-[#172826]/90" />
          <div className="absolute left-6 top-6 z-10 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.22em] text-white/80 sm:left-9 sm:top-9">
            <span className="h-2 w-2 bg-[#f17545]" /> Roto water storage / 2026
          </div>
          <img src={heroTank} alt="Roto water tank" className="absolute bottom-[8%] left-1/2 z-10 h-[78%] w-[82%] -translate-x-1/2 object-contain drop-shadow-[0_30px_40px_rgba(0,0,0,0.35)]" />
          <div className="absolute bottom-0 left-0 right-0 z-20 flex items-end justify-between bg-[#24251f] px-6 py-5 text-white sm:px-9 sm:py-6">
            <div><div className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/55">Storage that works</div><div className="mt-1 text-xl font-display font-bold uppercase sm:text-2xl">Everyday. Everywhere.</div></div>
            <Link to="/products" className="flex h-12 w-12 items-center justify-center bg-[#d34d26] transition-colors hover:bg-[#b83b1c]" aria-label="Explore tanks"><ArrowDownRight className="h-5 w-5" /></Link>
          </div>
        </motion.div>
      </div>
      <div className="mt-3 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-[#77776f]"><span>Engineered for real life</span><span>Scroll to explore ↓</span></div>
    </div>
  </section>
);

export default Hero;
