import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const testimonials = [
  {
    name: "James Mwangi",
    role: "Homeowner, Nairobi",
    text: "Excellent quality tanks. I bought the 2,000L tank for my home and the delivery was fast. Very happy with the purchase!",
  },
  {
    name: "Sarah Wanjiku",
    role: "Farm Owner, Nakuru",
    text: "We use the 10,000L tank for irrigation on our farm. It's been 3 years and the tank is still in perfect condition. Highly recommend.",
  },
  {
    name: "Peter Odhiambo",
    role: "School Principal, Kisumu",
    text: "Roto Tanks supplied 5 tanks for our school. Professional service, great prices, and the tanks are very durable. Top quality!",
  },
];

const Testimonials = () => {
  return (
    <section className="section-padding">
      <div className="container-max">
        <div className="dark-panel relative overflow-hidden px-6 py-8 sm:px-8 sm:py-10">
          <div className="absolute -left-8 top-10 h-40 w-40 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-44 w-44 rounded-full bg-accent/20 blur-3xl" />
          <div className="relative space-y-8">
            <SectionHeading
              eyebrow="Customer trust"
              title="A stronger proof section built around real buying confidence"
              description="Trust now has a larger visual role in the site, helping potential buyers see how the tanks fit real homes, farms, and institutions."
              tone="inverse"
            />

            <div className="grid gap-4 md:grid-cols-3">
              {testimonials.map((testimonial, index) => (
                <motion.article
                  key={testimonial.name}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.42, delay: index * 0.08 }}
                  className="rounded-[28px] border border-white/10 bg-white/10 px-5 py-6 backdrop-blur-md"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, starIndex) => (
                        <Star key={starIndex} className="h-4 w-4 fill-accent text-accent" />
                      ))}
                    </div>
                    <Quote className="h-5 w-5 text-white/40" />
                  </div>

                  <p className="mt-5 text-sm leading-7 text-white/80">"{testimonial.text}"</p>

                  <div className="mt-6 border-t border-white/10 pt-4">
                    <div className="font-display text-lg font-semibold text-white">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-white/60">{testimonial.role}</div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
