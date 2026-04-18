import { Hero } from "@/components/hero";
import { Features } from "@/components/features";
import { ReportSection } from "@/components/report-section";
import { Footer } from "@/components/footer";

export default function Page() {
  return (
    <main>
      <Hero />
      <Features />
      <ReportSection />
      <Footer />
    </main>
  );
}
