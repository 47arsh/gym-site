import { publishedTestimonials, site } from "@/config/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBar } from "@/components/layout/MobileBar";
import { Hero } from "@/components/sections/Hero";
import { Programs } from "@/components/sections/Programs";
import { Plans } from "@/components/sections/Plans";
import { Team } from "@/components/sections/Team";
import { Guide } from "@/components/sections/Guide";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { Visit } from "@/components/sections/Visit";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        {site.programs.length > 0 && <Programs />}
        {site.plans.length > 0 && <Plans />}
        {(site.trainers.length > 0 || site.gallery.length > 0) && <Team />}
        {site.guide.filePath && <Guide />}
        {publishedTestimonials.length > 0 && <Testimonials />}
        {site.faqs.length > 0 && <Faq />}
        <Visit />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
