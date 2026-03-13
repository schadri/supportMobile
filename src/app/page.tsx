import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Features from '@/components/Features';
import RemoteUnlocks from '@/components/RemoteUnlocks';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 font-sans text-slate-50 selection:bg-blue-500/30 overflow-x-hidden">
      <Navbar />
      <Hero />
      <Services />
      <Features />
      <RemoteUnlocks />
      <Contact />
      <Footer />
    </main>
  );
}
