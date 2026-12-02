import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import MarqueeTicker from '@/components/MarqueeTicker';
import ProjectsSection from '@/components/ProjectsSection';
import CapabilitiesSection from '@/components/CapabilitiesSection';
import ExperienceSection from '@/components/ExperienceSection';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F3EFEA] text-[#121212]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <MarqueeTicker />
        <ProjectsSection />
        <CapabilitiesSection />
        <ExperienceSection />
      </main>
      <Footer />
    </div>
  );
}
