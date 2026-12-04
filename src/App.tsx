import { ExperienceBento } from './components/ExperienceBento';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LocationSection } from './components/LocationSection';
import { RoomExplorer } from './components/RoomExplorer';
import { WhatsappFloatingButton } from './components/WhatsappFloatingButton';

export function App() {
  return (
    <div className="min-h-dvh flex flex-col bg-[#F7F7F5] text-[#16181D]">
      <Header />
      <main className="flex-1">
        <Hero />
        <RoomExplorer />
        <ExperienceBento />
        <LocationSection />
      </main>
      <Footer />
      <WhatsappFloatingButton />
    </div>
  );
}

export default App;
