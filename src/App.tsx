import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AdminLayout } from './admin/AdminLayout';
import { DashboardPage } from './admin/pages/DashboardPage';
import { LoginPage } from './admin/pages/LoginPage';
import { PromotionsPage } from './admin/pages/PromotionsPage';
import { RatesPage } from './admin/pages/RatesPage';
import { RoomsPage } from './admin/pages/RoomsPage';
import { SettingsPage } from './admin/pages/SettingsPage';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { LocationSection } from './components/LocationSection';
import { MobileBottomBar } from './components/MobileBottomBar';
import { Navbar } from './components/Navbar';
import { RoomsSection } from './components/RoomsSection';
import { ServicesBento } from './components/ServicesBento';
import { HotelDataProvider } from './context/HotelDataContext';
import { ToastProvider } from './context/ToastContext';

function PublicHotelSite() {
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

export function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <HotelDataProvider>
          <Routes>
            <Route path="/" element={<PublicHotelSite />} />
            <Route path="/admin/login" element={<LoginPage />} />
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<DashboardPage />} />
              <Route path="habitaciones" element={<RoomsPage />} />
              <Route path="tarifas" element={<RatesPage />} />
              <Route path="promociones" element={<PromotionsPage />} />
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
