import { MessageCircle, PhoneCall } from "lucide-react";
import { buildWhatsAppInquiryUrl } from "@/lib/whatsapp";

const MobileStickyCta = () => {
  return (
    <div className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-50 flex flex-col items-end gap-3 md:hidden">
      <a
        href="tel:+254786698012"
        className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/95 px-4 py-3 text-sm font-semibold text-foreground shadow-[0_22px_45px_-24px_rgba(9,34,41,0.55)] backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:bg-background"
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
          <PhoneCall className="h-4 w-4" />
        </span>
        <span>Call</span>
      </a>
      <a
        href={buildWhatsAppInquiryUrl({
          note: "I want to order a water tank from your homepage.",
        })}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-[0_24px_55px_-22px_rgba(37,211,102,0.85)] transition duration-300 hover:-translate-y-0.5 hover:brightness-105"
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
          <MessageCircle className="h-4 w-4" />
        </span>
        <span>WhatsApp</span>
      </a>
    </div>
  );
};

export default MobileStickyCta;

