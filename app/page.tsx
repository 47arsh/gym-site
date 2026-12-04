import { site } from "@/config/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBar } from "@/components/layout/MobileBar";
import { Hero } from "@/components/sections/Hero";
import { Programs } from "@/components/sections/Programs";
import { Plans } from "@/components/sections/Plans";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        {site.programs.length > 0 && <Programs />}
        {site.plans.length > 0 && <Plans />}
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
