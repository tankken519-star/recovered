import { MessageCircle } from "lucide-react";
import { buildWhatsAppInquiryUrl } from "@/lib/whatsapp";

type WhatsAppButtonProps = {
  whatsAppNumber?: string;
};

const WhatsAppButton = ({ whatsAppNumber }: WhatsAppButtonProps) => {
  return (
    <a
      href={buildWhatsAppInquiryUrl({ phoneNumber: whatsAppNumber })}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-4 z-50 hidden items-center gap-3 rounded-full border border-[#25D366]/25 bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-[0_24px_70px_-30px_rgba(37,211,102,0.9)] transition duration-300 hover:-translate-y-0.5 hover:brightness-105 md:inline-flex md:bottom-6 md:right-6"
      aria-label="Chat on WhatsApp"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20">
        <MessageCircle className="h-5 w-5" />
      </span>
      <span>Order on WhatsApp</span>
    </a>
  );
};

export default WhatsAppButton;
