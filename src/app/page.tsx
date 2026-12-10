import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";
import { Cta, Faq, Features, HowItWorks, Pricing, Showcase, Trust } from "@/components/sections";

export default function Home() {
  return (
    <div className="px-0 sm:px-6 lg:px-10">
      <Navbar />
      <main className="frame overflow-hidden">
        <Hero />
        <Trust />
        <Features />
        <HowItWorks />
        <Showcase />
        <Pricing />
        <Faq />
        <Cta />
      </main>
      <div className="frame border-line-dark">
        <Footer />
      </div>
    </div>
  );
}
