import { BadgeCheck, MessageCircleMore, ShieldCheck, Truck } from "lucide-react";

const trustItems = [
  {
    icon: Truck,
    title: "Fast delivery support",
    text: "Quick coordination for Nairobi and upcountry orders.",
  },
  {
    icon: ShieldCheck,
    title: "Durable tanks",
    text: "UV-treated roto tanks built for Kenyan conditions.",
  },
  {
    icon: BadgeCheck,
    title: "Visible prices",
    text: "Easy-to-scan sizes and prices without hidden steps.",
  },
  {
    icon: MessageCircleMore,
    title: "Direct ordering",
    text: "WhatsApp and call options kept high and easy to use.",
  },
];

const QuickTrustStrip = () => {
  return (
    <section className="px-4 py-4 sm:px-6 lg:px-8 lg:py-6">
      <div className="container-max">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {trustItems.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="surface-panel rounded-[26px] px-4 py-4 sm:px-5"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-display font-semibold text-foreground">
                    {title}
                  </h2>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">{text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuickTrustStrip;
