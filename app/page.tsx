import About from "@/components/about/About";
import ContactSection from "@/components/contactSection/ContactSection";
import Hero from "@/components/hero/Hero";
import Services from "@/components/services/Services";
import Testimonials from "@/components/testimonials/Testimonials";
import WhyChooseUs from "@/components/whyChooseUs/WhyChooseUs";


export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <About />
      <WhyChooseUs />
      <Testimonials />
      <ContactSection />
    </>
  )
}