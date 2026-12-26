import Benefits from "@/components/Benefits";
import PageLayout from "@/components/PageLayout";

const BenefitsPage = () => (
  <PageLayout
    eyebrow="Why Roto"
    title="Why these tanks work for practical Kenyan water storage needs"
    description="This page reframes the value story with clearer business credibility, stronger messaging, and a more professional visual hierarchy."
    highlights={[
      "Durability, UV protection, and broad capacity coverage are easier to understand.",
      "The page is structured to support both domestic and commercial buyers.",
      "Clear internal paths guide people back to the catalogue and size guide.",
    ]}
  >
    <Benefits />
  </PageLayout>
);

export default BenefitsPage;
