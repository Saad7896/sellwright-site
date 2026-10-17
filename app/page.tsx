import Hero from "@/components/Hero";
import Contact from "@/components/Contact";
import { About, Faq, Markets, Models, Process, Results, Services } from "@/components/Sections";

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <Models />
      <Process />
      <Markets />
      <Results />
      <About />
      <Faq />
      <Contact />
    </main>
  );
}
