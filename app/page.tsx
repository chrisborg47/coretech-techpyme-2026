import { About } from "@/components/About";
import { BeforeAfter } from "@/components/BeforeAfter";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { InfrastructureTable } from "@/components/InfrastructureTable";
import { Navbar } from "@/components/Navbar";
import { ProblemSection } from "@/components/ProblemSection";
import { Process } from "@/components/Process";
import { Services } from "@/components/Services";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProblemSection />
        <Services />
        <Process />
        <BeforeAfter />
        <InfrastructureTable />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
