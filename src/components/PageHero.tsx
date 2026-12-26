import { ArrowRight, CheckCircle2, MessageCircle, PhoneCall } from "lucide-react";
import { Link } from "react-router-dom";
import { buildWhatsAppInquiryUrl } from "@/lib/whatsapp";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
};

const PageHero = ({
  eyebrow,
  title,
  description,
  highlights,
}: PageHeroProps) => {
  return (
    <section className="relative overflow-hidden px-4 pb-8 pt-28 sm:px-6 sm:pt-32 lg:px-8">
      <div className="absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(circle_at_top,_rgba(19,124,128,0.18),_transparent_60%)]" />
      <div className="container-max relative">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="relative overflow-hidden rounded-[36px] bg-[linear-gradient(135deg,#0d2f35_0%,#113f49_45%,#0b252b_100%)] px-6 py-8 text-white shadow-[0_36px_80px_-40px_rgba(9,34,41,0.75)] sm:px-8 sm:py-10 lg:px-10 lg:py-12">
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),transparent_40%)]" />
            <div className="absolute -right-10 top-8 h-40 w-40 rounded-full bg-primary/30 blur-3xl" />
            <div className="absolute bottom-0 left-0 h-44 w-44 rounded-full bg-accent/20 blur-3xl" />

            <div className="relative space-y-6">
              <div className="inline-flex items-center rounded-full border border-white/10 bg-white/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.28em] text-white/80">
                {eyebrow}
              </div>

              <div className="space-y-4">
                <div className="text-sm font-medium uppercase tracking-[0.24em] text-white/50">
                  <Link to="/" className="transition-colors hover:text-white">
                    Home
                  </Link>
                  <span className="mx-2 text-white/30">/</span>
                  <span>{eyebrow}</span>
                </div>
                <h1 className="max-w-3xl text-4xl font-display font-semibold leading-tight sm:text-5xl lg:text-[3.65rem]">
                  {title}
                </h1>
                <p className="max-w-2xl text-base leading-7 text-white/70 sm:text-lg">
                  {description}
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href={buildWhatsAppInquiryUrl({
                    note: `I am interested in ${title.toLowerCase()}.`,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-primary inline-flex items-center justify-center gap-2"
                >
                  <MessageCircle className="h-4 w-4" />
                  Ask on WhatsApp
                </a>
                <a
                  href="tel:+254786698012"
                  className="cta-secondary inline-flex items-center justify-center gap-2 border-white/10 bg-white/10 text-white hover:bg-white/10"
                >
                  <PhoneCall className="h-4 w-4" />
                  Call Our Team
                </a>
              </div>
            </div>
          </div>

          <div className="grid gap-4">
            {highlights.map((highlight, index) => (
              <div
                key={highlight}
                className="surface-panel relative overflow-hidden rounded-[28px] px-5 py-6 sm:px-6"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    {index === highlights.length - 1 ? (
                      <ArrowRight className="h-5 w-5" />
                    ) : (
                      <CheckCircle2 className="h-5 w-5" />
                    )}
                  </div>
                  <div className="space-y-2">
                    <div className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                      {index === 0 ? "What to expect" : index === 1 ? "Built for Kenya" : "Buying support"}
                    </div>
                    <p className="text-base font-medium leading-7 text-foreground">
                      {highlight}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PageHero;

