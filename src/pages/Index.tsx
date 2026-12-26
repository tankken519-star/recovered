import Benefits from "@/components/Benefits";
import BrowseAllProducts from "@/components/BrowseAllProducts";
import FAQ from "@/components/FAQ";
import FeaturedProducts from "@/components/FeaturedProducts";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import MobileStickyCta from "@/components/MobileStickyCta";
import Navbar from "@/components/Navbar";
import Process from "@/components/Process";
import QuickTrustStrip from "@/components/QuickTrustStrip";
import Testimonials from "@/components/Testimonials";
import UseCases from "@/components/UseCases";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="flex flex-col">
        <Hero />
        <div className="order-3 lg:order-2">
          <QuickTrustStrip />
        </div>
        <div className="order-2 lg:order-3">
          <FeaturedProducts />
        </div>
      </div>
      <Process />
      <Benefits />
      <BrowseAllProducts />
      <UseCases />
      <Testimonials />
      <FAQ />
      <FinalCta />
      <Footer />
      <MobileStickyCta />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
