import { ArrowUpRight, Clock3, MapPin, MessageCircle, PhoneCall } from "lucide-react";
import { Link } from "react-router-dom";
import rotoLogo from "@/assets/roto-logo.png";
import { buildWhatsAppInquiryUrl } from "@/lib/whatsapp";

const quickLinks = [
  { label: "Tank catalogue", href: "/products" },
  { label: "Why choose Roto Tanks", href: "/benefits" },
  { label: "Use cases", href: "/use-cases" },
  { label: "Size guide", href: "/size-guide" },
  { label: "About us", href: "/about" },
  { label: "FAQs", href: "/faq" },
];

const tankLinks = ["1,000L", "2,000L", "3,000L", "5,000L", "10,000L", "20,000L", "24,000L"];

type FooterProps = {
  phoneNumber?: string;
  whatsAppNumber?: string;
};

const DEFAULT_PHONE_NUMBER = "+254755618199";

const Footer = ({
  phoneNumber = DEFAULT_PHONE_NUMBER,
  whatsAppNumber,
}: FooterProps) => {
  const phoneHref = `tel:${phoneNumber}`;

  return (
    <footer className="px-4 pb-24 pt-10 sm:px-6 md:pb-6 lg:px-8">
      <div className="container-max">
        <div className="dark-panel relative overflow-hidden px-6 py-8 sm:px-8 lg:px-10 lg:py-10">
          <div className="absolute -right-8 top-0 h-36 w-36 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-40 w-40 rounded-full bg-accent/20 blur-3xl" />
          <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div className="space-y-4">
              <div className="inline-flex items-center rounded-full border border-white/10 bg-white/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.28em] text-white/70">
                Ready to order?
              </div>
              <h2 className="max-w-2xl text-3xl font-display font-semibold leading-tight sm:text-4xl">
                Let's help you choose the right water tank and organise delivery with confidence.
              </h2>
              <p className="max-w-2xl text-base leading-7 text-white/70">
                Talk to our team for home supply, rental units, schools, farms, and business installations across Kenya.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <a
                href={buildWhatsAppInquiryUrl({
                  note: "I need help ordering a water tank.",
                  phoneNumber: whatsAppNumber,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-primary inline-flex items-center justify-center gap-2"
              >
                <MessageCircle className="h-4 w-4" />
                Order on WhatsApp
              </a>
              <a
                href={phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition duration-300 hover:bg-white/20"
              >
                <PhoneCall className="h-4 w-4" />
                Call {phoneNumber}
              </a>
            </div>
          </div>

          <div className="soft-divider mt-8" />

          <div className="relative mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.65fr_0.65fr_0.9fr]">
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/10">
                  <img
                    src={rotoLogo}
                    alt="Roto Tanks Kenya"
                    className="h-9 w-auto brightness-0 invert"
                  />
                </div>
                <div>
                  <div className="text-sm font-semibold uppercase tracking-[0.28em] text-white/50">
                    Roto Tanks Kenya
                  </div>
                  <div className="text-sm text-white/70">
                    Reliable water storage for Kenyan homes, projects, and businesses.
                  </div>
                </div>
              </div>

              <div className="grid gap-3 text-sm text-white/70">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 text-accent" />
                  <span>Industrial Area, Nairobi, Kenya</span>
                </div>
                <div className="flex items-start gap-3">
                  <Clock3 className="mt-0.5 h-4 w-4 text-accent" />
                  <span>Mon - Sat: 8:00am - 6:00pm</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-white/50">
                Explore
              </h3>
              <div className="grid gap-3">
                {quickLinks.map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    className="inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-white/50">
                Popular sizes
              </h3>
              <div className="flex flex-wrap gap-2">
                {tankLinks.map((capacity) => (
                  <span
                    key={capacity}
                    className="inline-flex rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-[0.2em] text-white/70"
                  >
                    {capacity}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-white/50">
                Direct contact
              </h3>
              <div className="grid gap-3 text-sm">
                <a
                  href={phoneHref}
                  className="text-white/70 transition-colors hover:text-white"
                >
                  {phoneNumber}
                </a>
                <a
                  href="mailto:rototank15@gmail.com"
                  className="text-white/70 transition-colors hover:text-white"
                >
                  rototank15@gmail.com
                </a>
                <a
                  href={buildWhatsAppInquiryUrl({ phoneNumber: whatsAppNumber })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 transition-colors hover:text-white"
                >
                  Open WhatsApp chat
                </a>
              </div>
            </div>
          </div>

          <div className="relative mt-8 flex flex-col gap-2 border-t border-white/10 pt-5 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Roto Tanks Kenya. All rights reserved.</p>
            <p>Professional water storage solutions for homes, rentals, schools, farms, and business sites.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

