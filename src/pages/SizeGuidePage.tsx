import PageLayout from "@/components/PageLayout";
import SizeGuide from "@/components/SizeGuide";

const SizeGuidePage = () => (
  <PageLayout
    eyebrow="Size guide"
    title="Compare tank sizes before you place your order"
    description="The new size guide presents the same support information in a clearer, more buyer-friendly structure for households, institutions, and projects."
    highlights={[
      "Capacity, people served, and common use are easier to compare at a glance.",
      "The guide adds better context around domestic, commercial, and institutional demand.",
      "WhatsApp advice remains one click away for buyers who need help choosing.",
    ]}
  >
    <SizeGuide />
  </PageLayout>
);

export default SizeGuidePage;
