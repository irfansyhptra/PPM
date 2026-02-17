import Navbar from "@/components/Navbar";
import CurvedLoop from "@/components/CurvedLoop";
import HeroSection from "@/sections/HeroSection";
import AboutSection from "@/sections/AboutSection";
import LeaderSection from "@/sections/LeaderSection";
import ProkerSection from "@/sections/ProkerSection";
import OprecSection from "@/sections/OprecSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <div className="relative z-10 -my-8 sm:-my-12 md:-my-16 overflow-hidden">
          <CurvedLoop
            marqueeText="PPM ✦ Penelitian ✦ Pengembangan ✦ Mahasiswa ✦ IDSC ✦ Informatika ✦ HMIF ✦ "
            speed={2.1}
            curveAmount={110}
            direction="left"
            interactive
            className="text-white/15"
          />
        </div>
        <LeaderSection />
        <ProkerSection />
        <OprecSection />
      </main>
      <Footer />
    </>
  );
}
