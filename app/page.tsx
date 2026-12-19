import Nav from "@/components/nav";
import Hero from "@/components/hero";
import Services from "@/components/services";
import Work from "@/components/work";
import Process from "@/components/process";
import Pricing from "@/components/pricing";
import About from "@/components/about";
import Faq from "@/components/faq";
import Contact from "@/components/contact";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Services />
        <Work />
        <Process />
        <Pricing />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
