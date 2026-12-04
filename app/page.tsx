import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import HumanManifesto from "./components/HumanManifesto";
import About from "./components/About";
import Services from "./components/Services";
import WhyChooseUs from "./components/WhyChooseUs";
import HowItWorks from "./components/HowItWorks";
import Faq from "./components/Faq";
import CtaBanner from "./components/CtaBanner";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col relative bg-[#FDFCFB]">
      {/* Top Fixed / Scrolled Navigation */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Human Manifesto & Philosophy */}
      <HumanManifesto />

      {/* About Dra. Natacha Pequeno */}
      <About />

      {/* Specialized Services / Practice Areas */}
      <Services />

      {/* Why Choose & Pillars */}
      <WhyChooseUs />

      {/* How It Works / Journey */}
      <HowItWorks />

      {/* FAQ Accordion */}
      <Faq />

      {/* Conversion Banner */}
      <CtaBanner />

      {/* Institutional Footer */}
      <Footer />

      {/* Persistent Floating WhatsApp */}
      <FloatingWhatsApp />
    </main>
  );
}
