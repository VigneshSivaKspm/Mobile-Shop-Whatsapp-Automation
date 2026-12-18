import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { MotionConfig } from 'framer-motion';
import AOS from 'aos';
import { ShopProvider } from './context/ShopContext';
import { CustomerLayout } from './components/layout/CustomerLayout';
import { AdminLayout } from './components/layout/AdminLayout';
import { HomePage } from './pages/customer/HomePage';
import { MobilesCataloguePage } from './pages/customer/MobilesCataloguePage';
import { MobileDetailsPage } from './pages/customer/MobileDetailsPage';
import { ComparePage } from './pages/customer/ComparePage';
import { AccessoriesPage } from './pages/customer/AccessoriesPage';
import { RepairPortalPage } from './pages/customer/RepairPortalPage';
import { AIAssistantPage } from './pages/simulators/AIAssistantPage';
import { WhatsAppSimulatorPage } from './pages/simulators/WhatsAppSimulatorPage';
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminProductsPage } from './pages/admin/AdminProductsPage';
import { AdminCustomersPage } from './pages/admin/AdminCustomersPage';
import { AdminRepairsPage } from './pages/admin/AdminRepairsPage';
import { AdminCommsPage } from './pages/admin/AdminCommsPage';
import { AdminWebsitePage } from './pages/admin/AdminWebsitePage';
import { AdminReportsPage } from './pages/admin/AdminReportsPage';
import { AdminSystemPage } from './pages/admin/AdminSystemPage';

const ScrollAndAosManager: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    AOS.refresh();
  }, [pathname]);
  return null;
};

export function App() {
  useEffect(() => {
    AOS.init({
      duration: 550,
      once: true,
      easing: 'ease-out-cubic',
      disable: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ShopProvider>
        <BrowserRouter>
          <ScrollAndAosManager />
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 2800,
              style: { fontSize: '13px', fontWeight: 600, borderRadius: '12px' },
            }}
          />
          <Routes>
            {/* Customer Storefront & Interactive Simulators */}
            <Route element={<CustomerLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/mobiles" element={<MobilesCataloguePage />} />
              <Route path="/mobiles/:id" element={<MobileDetailsPage />} />
              <Route path="/compare" element={<ComparePage />} />
              <Route path="/accessories" element={<AccessoriesPage />} />
              <Route path="/repairs" element={<RepairPortalPage />} />
              <Route path="/ai-assistant" element={<AIAssistantPage />} />
              <Route path="/whatsapp-simulator" element={<WhatsAppSimulatorPage />} />
            </Route>

            {/* Admin Auth */}
            <Route path="/admin/login" element={<AdminLoginPage />} />

            {/* Admin Management Dashboard */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboardPage mode="overview" />} />
              <Route path="analytics" element={<AdminDashboardPage mode="analytics" />} />
              <Route path="products" element={<AdminProductsPage />} />
              <Route path="customers" element={<AdminCustomersPage />} />
              <Route path="repairs" element={<AdminRepairsPage />} />
              <Route path="comms" element={<AdminCommsPage />} />
              <Route path="website" element={<AdminWebsitePage />} />
              <Route path="reports" element={<AdminReportsPage />} />
              <Route path="system" element={<AdminSystemPage />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </ShopProvider>
    </MotionConfig>
  );
}

export default App;
