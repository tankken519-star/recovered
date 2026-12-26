import Contact from "@/components/Contact";
import PageLayout from "@/components/PageLayout";

const ContactPage = () => (
  <PageLayout
    eyebrow="Contact"
    title="Speak to the team and request your quote with less friction"
    description="The contact page is now designed like a proper conversion page, with clear channels, stronger trust cues, and a direct WhatsApp handoff."
    highlights={[
      "Phone, WhatsApp, email, and quote request options are all presented more clearly.",
      "The page sets better response expectations and location trust for Kenyan buyers.",
      "The quote form opens WhatsApp directly with prefilled details for quicker support.",
    ]}
  >
    <Contact />
  </PageLayout>
);

export default ContactPage;
