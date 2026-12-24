import Auth from "./pages/Auth";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import ProfilePage from "@/pages/ProfilePage";
import DownloadPage from "@/pages/DownloadPage";
import LandingPage from "./pages/LandingPage";
import TermsPage from "./pages/TermsPage";
import PrivacyPage from "./pages/PrivacyPage";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Index from "./pages/Index";
import CategoryPage from "./pages/CategoryPage";
import VenueDetail from "./pages/VenueDetail";
import BrochurePage from "./pages/BrochurePage";
import PulsePage from "./pages/PulsePage";
import DirectoryPage from "./pages/DirectoryPage";
import AdvertisePage from "./pages/AdvertisePage";
import BlogPage from "./pages/BlogPage";
import AboutPage from "./pages/AboutPage";
import NotFound from "./pages/NotFound";
import DynamicBackground from "./components/DynamicBackground";
import WageniPage from "./pages/WageniPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <DynamicBackground />
        <Routes>
          <Route path="/auth" element={<Auth />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/dashboard" element={<UserDashboard />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/download" element={<DownloadPage />} />
          <Route path="/" element={<LandingPage />} />
          <Route path="/explore" element={<Index />} />
          <Route path="/wageni" element={<WageniPage />} />
          <Route path="/category/:id" element={<CategoryPage />} />
          <Route path="/venue/:id" element={<VenueDetail />} />
          <Route path="/brochure/:id" element={<BrochurePage />} />
          <Route path="/pulse" element={<PulsePage />} />
          <Route path="/directory" element={<DirectoryPage />} />
          <Route path="/advertise" element={<AdvertisePage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;