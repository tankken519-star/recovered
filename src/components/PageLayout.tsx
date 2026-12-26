import { ReactNode } from "react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import WhatsAppButton from "@/components/WhatsAppButton";

type PageLayoutProps = {
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
  children: ReactNode;
};

const PageLayout = ({
  eyebrow,
  title,
  description,
  highlights,
  children,
}: PageLayoutProps) => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <PageHero
          eyebrow={eyebrow}
          title={title}
          description={description}
          highlights={highlights}
        />
        {children}
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default PageLayout;
