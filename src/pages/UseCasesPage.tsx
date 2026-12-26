import PageLayout from "@/components/PageLayout";
import UseCases from "@/components/UseCases";

const UseCasesPage = () => (
  <PageLayout
    eyebrow="Use cases"
    title="See how the tanks fit homes, rentals, schools, farms, and projects"
    description="The updated structure now connects product browsing to real applications, helping buyers understand where each tank size makes sense."
    highlights={[
      "Domestic and commercial use cases are grouped more clearly for faster decisions.",
      "The layout supports trust by showing practical fit instead of generic filler content.",
      "This page works as a bridge between discovery, catalogue browsing, and direct contact.",
    ]}
  >
    <UseCases />
  </PageLayout>
);

export default UseCasesPage;
