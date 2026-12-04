import { site } from "@/config/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBar } from "@/components/layout/MobileBar";
import { Hero } from "@/components/sections/Hero";
import { Programs } from "@/components/sections/Programs";
import { Plans } from "@/components/sections/Plans";
import { Team } from "@/components/sections/Team";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        {site.programs.length > 0 && <Programs />}
        {site.plans.length > 0 && <Plans />}
        {(site.trainers.length > 0 || site.gallery.length > 0) && <Team />}
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
