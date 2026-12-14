import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AdminLayout } from './admin/AdminLayout';
import { CmsPage } from './admin/pages/CmsPage';
import { DashboardPage } from './admin/pages/DashboardPage';
import { LoginPage } from './admin/pages/LoginPage';
import { MediaPage } from './admin/pages/MediaPage';
import { RatesPage } from './admin/pages/RatesPage';
import { RoomsPage } from './admin/pages/RoomsPage';
import { SeasonsAndPromosPage } from './admin/pages/SeasonsAndPromosPage';
import { SettingsPage } from './admin/pages/SettingsPage';
import { BentoSpaces } from './components/BentoSpaces';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Hero } from './components/Hero';
import { LocationSection } from './components/LocationSection';
import { MobileBottomBar } from './components/MobileBottomBar';
import { Navbar } from './components/Navbar';
import { QuoteBar } from './components/QuoteBar';
import { RoomsSection } from './components/RoomsSection';
import { ServicesSection } from './components/ServicesSection';
import { HotelDataProvider } from './context/HotelDataContext';
import { ToastProvider } from './context/ToastContext';

function PublicHotelSite() {
  return (
    <div className="min-h-dvh flex flex-col bg-[#FAF8F5] text-[#181A1B]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <QuoteBar />
        <BentoSpaces />
        <RoomsSection />
        <ServicesSection />
        <GallerySection />
        <LocationSection />
      </main>
      <Footer />
      <MobileBottomBar />
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <HotelDataProvider>
          <Routes>
            <Route path="/" element={<PublicHotelSite />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/admin/login" element={<Navigate to="/login" replace />} />
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<DashboardPage />} />
              <Route path="habitaciones" element={<RoomsPage />} />
              <Route path="tarifas" element={<RatesPage />} />
              <Route path="temporadas" element={<SeasonsAndPromosPage />} />
              <Route path="cms" element={<CmsPage />} />
              <Route path="media" element={<MediaPage />} />
              <Route path="configuracion" element={<SettingsPage />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </HotelDataProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}

export default App;
