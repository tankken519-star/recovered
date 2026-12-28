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

const DEFAULT_PHONE_NUMBER = "+254755618199";

const Navbar = ({
  phoneNumber = DEFAULT_PHONE_NUMBER,
  whatsAppNumber,
}: NavbarProps) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const phoneHref = `tel:${phoneNumber}`;

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const isLightShell = true;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#24251f]/15 bg-[#f4f1e8]/95 px-4 py-2 backdrop-blur-md sm:px-6 lg:px-8">
      <div className="container-max">
        <div
          className={cn(
            "border-0 px-0 py-1 transition-all duration-300 sm:px-0",
            isLightShell
              ? "bg-transparent text-foreground"
              : "bg-transparent text-foreground"
          )}
        >
          <div className="flex items-center gap-3 lg:gap-5">
            <Link to="/" className="flex min-w-0 items-center gap-3">
              <div
                className={cn(
                  "flex h-11 w-11 items-center justify-center border border-foreground/15",
                  "bg-background"
                )}
              >
                <img src={rotoLogo} alt="Roto Tanks Kenya" className="h-8 w-auto" />
              </div>
              <div className="min-w-0">
                <div
                  className={cn(
                    "truncate text-xs font-extrabold uppercase tracking-[0.2em]",
                    "text-foreground"
                  )}
                >
                  Roto Tanks Kenya
                </div>
                <div
                  className={cn(
                    "truncate text-xs",
                    "text-muted-foreground"
                  )}
                >
                  Water storage solutions for homes, farms, schools, and projects
                </div>
              </div>
            </Link>

            <div className="hidden flex-1 items-center justify-center lg:flex">
              <div
                className={cn(
                  "flex items-center gap-0.5 border-l border-foreground/15 px-2",
                  "bg-transparent"
                )}
              >
                {navLinks.map((link) => {
                  const active = location.pathname === link.href;

                  return (
                    <Link
                      key={link.href}
                      to={link.href}
                      className={cn(
                        "px-3 py-2 text-xs font-bold transition-all duration-200",
                        active
                          ? isLightShell
                            ? "bg-primary text-primary-foreground"
                            : "bg-primary text-primary-foreground"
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

