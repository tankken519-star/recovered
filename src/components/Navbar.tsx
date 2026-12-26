import { AnimatePresence, motion } from "framer-motion";
import { Menu, MessageCircle, PhoneCall, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import rotoLogo from "@/assets/roto-logo.png";
import { buildWhatsAppInquiryUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Tanks", href: "/products" },
  { label: "Why Roto", href: "/benefits" },
  { label: "Use Cases", href: "/use-cases" },
  { label: "Size Guide", href: "/size-guide" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

const servicePoints = [
  "Delivery coordination across Kenya",
  "Direct WhatsApp ordering support",
  "Mon - Sat sales assistance",
];

type NavbarProps = {
  phoneNumber?: string;
  whatsAppNumber?: string;
};

const DEFAULT_PHONE_NUMBER = "+254786698012";

const Navbar = ({
  phoneNumber = DEFAULT_PHONE_NUMBER,
  whatsAppNumber,
}: NavbarProps) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const phoneHref = `tel:${phoneNumber}`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const isLightShell = scrolled || location.pathname !== "/";

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 py-4 sm:px-6 lg:px-8">
      <div className="container-max">
        <div
          className={cn(
            "rounded-[30px] border px-4 py-3 transition-all duration-300 sm:px-6",
            isLightShell
              ? "surface-panel border-border/80"
              : "border-white/10 bg-[rgba(13,47,53,0.68)] text-white shadow-[0_30px_80px_-50px_rgba(9,34,41,0.85)] backdrop-blur-xl"
          )}
        >
          <div className="flex items-center gap-3 lg:gap-5">
            <Link to="/" className="flex min-w-0 items-center gap-3">
              <div
                className={cn(
                  "flex h-12 w-12 items-center justify-center rounded-2xl border",
                  isLightShell ? "border-border/80 bg-background" : "border-white/10 bg-white/10"
                )}
              >
                <img src={rotoLogo} alt="Roto Tanks Kenya" className="h-8 w-auto" />
              </div>
              <div className="min-w-0">
                <div
                  className={cn(
                    "truncate text-sm font-semibold uppercase tracking-[0.28em]",
                    isLightShell ? "text-primary" : "text-white/70"
                  )}
                >
                  Roto Tanks Kenya
                </div>
                <div
                  className={cn(
                    "truncate text-sm",
                    isLightShell ? "text-muted-foreground" : "text-white/70"
                  )}
                >
                  Water storage solutions for homes, farms, schools, and projects
                </div>
              </div>
            </Link>

            <div className="hidden flex-1 items-center justify-center lg:flex">
              <div
                className={cn(
                  "flex items-center gap-1 rounded-full px-2 py-2",
                  isLightShell ? "bg-muted/60" : "bg-white/10"
                )}
              >
                {navLinks.map((link) => {
                  const active = location.pathname === link.href;

                  return (
                    <Link
                      key={link.href}
                      to={link.href}
                      className={cn(
                        "rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200",
                        active
                          ? isLightShell
                            ? "bg-background text-primary shadow-sm"
                            : "bg-white text-foreground"
                          : isLightShell
                            ? "text-foreground/80 hover:text-primary"
                            : "text-white/70 hover:text-white"
                      )}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="hidden items-center gap-2 lg:flex">
              <a
                href={buildWhatsAppInquiryUrl({ phoneNumber: whatsAppNumber })}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition duration-300",
                  isLightShell
                    ? "bg-primary text-primary-foreground hover:brightness-110"
                    : "bg-white/10 text-white hover:bg-white/20"
                )}
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
              <a
                href={phoneHref}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold",
                  isLightShell
                    ? "border border-border/80 bg-background text-foreground hover:text-primary"
                    : "border border-white/10 bg-transparent text-white hover:bg-white/10"
                )}
              >
                <PhoneCall className="h-4 w-4" />
                Call
              </a>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              className={cn(
                "ml-auto inline-flex h-11 w-11 items-center justify-center rounded-2xl border lg:hidden",
                isLightShell
                  ? "border-border/80 bg-background text-foreground"
                  : "border-white/10 bg-white/10 text-white"
              )}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          <div
            className={cn(
              "mt-3 hidden items-center gap-3 border-t pt-3 text-xs font-medium uppercase tracking-[0.22em] lg:flex",
              isLightShell ? "border-border/70 text-muted-foreground" : "border-white/10 text-white/50"
            )}
          >
            {servicePoints.map((point) => (
              <span key={point} className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                {point}
              </span>
            ))}
          </div>

          <AnimatePresence initial={false}>
            {mobileOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.24, ease: "easeOut" }}
                className="overflow-hidden lg:hidden"
              >
                <div
                  className={cn(
                    "mt-4 space-y-4 border-t pt-4",
                    isLightShell ? "border-border/70" : "border-white/10"
                  )}
                >
                  <div className="grid gap-2">
                    {navLinks.map((link) => {
                      const active = location.pathname === link.href;

                      return (
                        <Link
                          key={link.href}
                          to={link.href}
                          className={cn(
                            "rounded-2xl px-4 py-3 text-sm font-semibold",
                            active
                              ? isLightShell
                                ? "bg-primary text-primary-foreground"
                                : "bg-white text-foreground"
                              : isLightShell
                                ? "bg-muted/50 text-foreground"
                                : "bg-white/10 text-white"
                          )}
                        >
                          {link.label}
                        </Link>
                      );
                    })}
                  </div>

                  <div className="grid gap-2 sm:grid-cols-2">
                    <a
                      href={buildWhatsAppInquiryUrl({ phoneNumber: whatsAppNumber })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cta-primary inline-flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Open WhatsApp
                    </a>
                    <a
                      href={phoneHref}
                      className={cn(
                        "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold",
                        isLightShell
                          ? "border border-border/80 bg-background text-foreground"
                          : "border border-white/10 bg-white/10 text-white"
                      )}
                    >
                      <PhoneCall className="h-4 w-4" />
                      Call Sales
                    </a>
                  </div>

                  <div
                    className={cn(
                      "grid gap-2 rounded-[24px] border p-4",
                      isLightShell
                        ? "border-border/80 bg-muted/40 text-muted-foreground"
                        : "border-white/10 bg-white/10 text-white/70"
                    )}
                  >
                    {servicePoints.map((point) => (
                      <div key={point} className="flex items-center gap-3 text-sm">
                        <span className="h-2 w-2 rounded-full bg-accent" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

