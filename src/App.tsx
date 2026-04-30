import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import Index from "./pages/Index";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import PortfolioPage from "./pages/PortfolioPage";
import PackagesPage from "./pages/PackagesPage";
import ContactPage from "./pages/ContactPage";
import NotFound from "./pages/NotFound";
import AdminDashboard from "./pages/admin/AdminDashboard";
import { AuthProvider, useAuth } from "./context/AuthContext";
import AuthModal from "./components/AuthModal";
import TestimonialsPage from "./pages/TestimonialsPage";
import ProcessPage from "./pages/Process";
import InsightsPage from "./pages/InsightsPage";
import bg from "./assets/backgorund.png";
const queryClient = new QueryClient();

const AdminRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAdmin, isAuthenticated } = useAuth();
  if (!isAuthenticated || !isAdmin) return <Navigate to="/" replace />;
  return <>{children}</>;
};

/**
 * GateKeeper — requires authentication for non-root routes
 * Root "/" is accessible without login, but other routes require auth
 */
import { useLocation } from "react-router-dom";

const GateKeeper = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuth();
  const { pathname } = useLocation();
  
  // Check if this is the root route
  const isRootRoute = pathname === "/";
  
  // Only require auth for non-root routes
  const shouldRequireAuth = !isRootRoute && !isAuthenticated;
  
  return (
    <>
      {children}
      <AuthModal
        isOpen={shouldRequireAuth}
        isRequired={true}
        onClose={() => { /* closed automatically after login/register */ }}
        defaultTab="login"
      />
    </>
  );
};

const AppRoutes = () => (
  <BrowserRouter>
    <Routes>
      <Route
        path="/admin/*"
        element={
          <AdminRoute>
            <AdminDashboard />
          </AdminRoute>
        }
      />
      <Route
        path="/*"
        element={
          <GateKeeper>
            <Layout>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/portfolio" element={<PortfolioPage />} />
                <Route path="/packages" element={<PackagesPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/testimonial" element={<TestimonialsPage/>} />
                <Route path="/process" element={<ProcessPage/>}/>
                <Route path="/insights" element={<InsightsPage/>}/>
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Layout>
          </GateKeeper>
        }
      />
    </Routes>
  </BrowserRouter>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <AppRoutes />
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
