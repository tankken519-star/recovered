import FAQ from "@/components/FAQ";
import PageLayout from "@/components/PageLayout";

const FAQPage = () => (
  <PageLayout
    eyebrow="FAQs"
    title="Answers to the questions buyers ask before ordering"
    description="This page now feels like a practical support layer in the sales journey, making it easier to address uncertainty and move toward a confident enquiry."
    highlights={[
      "Common questions about size, delivery, safety, and ordering are easier to scan.",
      "The layout supports faster mobile reading without feeling like a template accordion page.",
      "Buyers still have direct routes into contact and WhatsApp support from anywhere on the site.",
    ]}
  >
    <FAQ />
  </PageLayout>
);

export default FAQPage;
