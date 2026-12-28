import { MessageCircle, PhoneCall } from "lucide-react";
import { buildWhatsAppInquiryUrl } from "@/lib/whatsapp";

const FinalCta = () => {
  return (
    <section className="section-padding pb-24 md:pb-24">
      <div className="container-max">
        <div className="dark-panel relative overflow-hidden px-6 py-8 sm:px-8 sm:py-10">
          <div className="absolute -right-8 top-0 h-36 w-36 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-40 w-40 rounded-full bg-accent/20 blur-3xl" />

          <div className="relative grid gap-6 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <div className="space-y-4">
              <div className="inline-flex items-center rounded-full border border-white/10 bg-white/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.28em] text-white/70">
                Final step
              </div>
              <h2 className="max-w-2xl text-3xl font-display font-semibold leading-tight text-white sm:text-4xl">
                Ready to order your water tank today?
              </h2>
              <p className="max-w-2xl text-base leading-7 text-white/70">
                Prices are already visible. Ordering is simple. Message us on WhatsApp or call now and we will help you confirm the right tank and delivery details quickly.
              </p>
              <div className="flex flex-wrap gap-2">
                {["Starting from KSh 5,500", "Fast response", "Homes to large projects"].map((item) => (
                  <span
                    key={item}
                    className="inline-flex rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/70"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid gap-3">
              <a
                href={buildWhatsAppInquiryUrl({
                  note: "I am ready to order a water tank. Please help me choose the right size and delivery option.",
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-primary inline-flex items-center justify-center gap-2"
              >
                <MessageCircle className="h-4 w-4" />
                Order on WhatsApp now
              </a>
              <a
                href="tel:+254755618199"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition duration-300 hover:bg-white/10"
              >
                <PhoneCall className="h-4 w-4" />
                Call +254755618199
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCta;

