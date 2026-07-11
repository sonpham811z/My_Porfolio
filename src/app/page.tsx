import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import WorkExperience from "@/components/sections/WorkExperience";
import PortfolioShowcase from "@/components/sections/PortfolioShowcase";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="flex-1 flex flex-col">
        <Hero />
        <About />
        <WorkExperience />
        <PortfolioShowcase />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
