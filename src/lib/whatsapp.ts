const WHATSAPP_NUMBER = "+254786698012";
export const QUOTE_REQUEST_WHATSAPP_NUMBER = "+254786698012";

type WhatsAppInquiryOptions = {
  name?: string;
  location?: string;
  quantity?: string;
  tankSize?: string;
  note?: string;
  phoneNumber?: string;
};

export const buildWhatsAppInquiryUrl = (options: WhatsAppInquiryOptions = {}) => {
  const name = options.name ?? "";
  const location = options.location ?? "";
  const quantity = options.quantity ?? "";
  const tankSize = options.tankSize ?? "";
  const phoneNumber = (options.phoneNumber ?? WHATSAPP_NUMBER).replace(/^\+/, "");
  const lines = [
    "Hello Roto Tanks Kenya, I would like to order a water tank.",
    "",
    `Name: ${name}`,
    `Location: ${location}`,
    `Quantity: ${quantity}`,
    `Tank Size: ${tankSize}`,
  ];

  if (options.note) {
    lines.push(`Note: ${options.note}`);
  }

  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
};

