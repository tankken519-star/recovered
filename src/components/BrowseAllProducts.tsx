import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeading from "@/components/SectionHeading";

const BrowseAllProducts = () => {
  return (
    <section className="section-padding pt-10">
      <div className="container-max">
        <div className="surface-card rounded-[34px] px-6 py-8 sm:px-8 sm:py-10">
          <SectionHeading
            eyebrow="Full product range"
            title="Need more tank sizes? Browse the full products page."
            description="Compare every available size and price on the dedicated products page when you want the complete catalogue."
            action={
              <div className="pt-2">
                <Link
                  to="/products#catalogue"
                  className="cta-primary inline-flex items-center justify-center gap-2"
                >
                  View all products
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            }
          />
        </div>
      </div>
    </section>
  );
};

export default BrowseAllProducts;
