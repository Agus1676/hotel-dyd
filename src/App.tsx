import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { LocationSection } from './components/LocationSection';
import { MobileBottomBar } from './components/MobileBottomBar';
import { Navbar } from './components/Navbar';
import { RoomsSection } from './components/RoomsSection';
import { ServicesBento } from './components/ServicesBento';

export function App() {
  return (
    <div className="min-h-dvh flex flex-col bg-[#FAF8F5] text-[#0F2537]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <RoomsSection />
        <ServicesBento />
        <LocationSection />
      </main>
      <Footer />
      <MobileBottomBar />
    </div>
  );
}

export default App;
