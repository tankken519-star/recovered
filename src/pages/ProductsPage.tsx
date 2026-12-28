import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Products from "@/components/Products";
import WhatsAppButton from "@/components/WhatsAppButton";

const PRODUCTS_PAGE_PHONE_NUMBER = "+254755618199";
const PRODUCTS_PAGE_WHATSAPP_NUMBER = "+254755618199";

const ProductsPage = () => (
  <div className="min-h-screen bg-background text-foreground">
    <Navbar
      phoneNumber={PRODUCTS_PAGE_PHONE_NUMBER}
      whatsAppNumber={PRODUCTS_PAGE_WHATSAPP_NUMBER}
    />
    <main className="pt-28 sm:pt-32">
      <h1 className="sr-only">Browse all available Roto tank sizes and prices</h1>
      <Products
        introPosition="below"
        phoneNumber={PRODUCTS_PAGE_PHONE_NUMBER}
        whatsAppNumber={PRODUCTS_PAGE_WHATSAPP_NUMBER}
        deliveryAction="call"
        sectionClassName="pt-0"
      />
    </main>
    <Footer
      phoneNumber={PRODUCTS_PAGE_PHONE_NUMBER}
      whatsAppNumber={PRODUCTS_PAGE_WHATSAPP_NUMBER}
    />
    <WhatsAppButton whatsAppNumber={PRODUCTS_PAGE_WHATSAPP_NUMBER} />
  </div>
);

export default ProductsPage;

