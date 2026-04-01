import Auth from "./pages/Auth";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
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

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <DynamicBackground />
        <Routes>
          <Route path="/auth" element={<Auth />} />
          <Route path="/" element={<Index />} />
          <Route path="/category/:id" element={<CategoryPage />} />
          <Route path="/venue/:id" element={<VenueDetail />} />
          <Route path="/brochure/:id" element={<BrochurePage />} />
          <Route path="/pulse" element={<PulsePage />} />
          <Route path="/directory" element={<DirectoryPage />} />
          <Route path="/advertise" element={<AdvertisePage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;