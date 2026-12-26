import About from "@/components/About";
import PageLayout from "@/components/PageLayout";

const AboutPage = () => (
  <PageLayout
    eyebrow="About us"
    title="A more authoritative business profile for Roto Tanks Kenya"
    description="The refreshed design gives the company story more weight, presenting experience, reach, and trust with a structure that feels fit for a real business website."
    highlights={[
      "Experience, reach, and reliability are now framed as part of the buying confidence story.",
      "The page supports both first-time retail buyers and larger institutional enquiries.",
      "Clear contact routes make it easier to move from research to action.",
    ]}
  >
    <About />
  </PageLayout>
);

export default AboutPage;
