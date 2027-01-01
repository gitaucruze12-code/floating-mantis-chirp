import { lazy, Suspense } from "react";
import UserDashboard from "./pages/UserDashboard";
import ProfilePage from "@/pages/ProfilePage";
import BookingsPage from "@/pages/BookingsPage";
import MessagesPage from "@/pages/MessagesPage";
import AccountInfoPage from "@/pages/AccountInfoPage";
import DownloadPage from "@/pages/DownloadPage";
import LandingPage from "./pages/LandingPage";
import HomePage from "./pages/HomePage";
import TermsPage from "./pages/TermsPage";
import PrivacyPage from "./pages/PrivacyPage";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import BottomNav from "./components/BottomNav";
import ScrollHint from "./components/ScrollHint";
import PrimaryNavigation from "./components/PrimaryNavigation";
import { usePageTransition } from "./hooks/usePageTransition";
import { useScrollToHash } from "./hooks/useScrollToHash";
import { useBackToLanding } from "./hooks/useBackToLanding";
import { useVisitCount } from "./hooks/useVisitCount";
import SiteLayout from "./components/SiteLayout";
import Index from "./pages/Index";
import CategoryPage from "./pages/CategoryPage";
import VenueDetail from "./pages/VenueDetail";
import PulsePage from "./pages/PulsePage";
import CookieNotice from "./components/CookieNotice";
import CookiesPage from "./pages/CookiesPage";
import SecurityPage from "./pages/SecurityPage";
import DemoBanner from "./components/DemoBanner";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import ContactPage from "./pages/ContactPage";
import DirectoryPage from "./pages/DirectoryPage";
import AdvertisePage from "./pages/AdvertisePage";
import BlogPage from "./pages/BlogPage";
import AboutPage from "./pages/AboutPage";
import NotFound from "./pages/NotFound";
import DynamicBackground from "./components/DynamicBackground";
import TastyPage from "./pages/TastyPage";
import PropertyPage from "./pages/PropertyPage";
import SafariPage from "./pages/SafariPage";
import ShopLocalPage from "./pages/ShopLocalPage";
import HeartPage from "./pages/HeartPage";
import VibePage from "./pages/VibePage";
import PhotoCreditsPage from "./pages/PhotoCreditsPage";

// Only the owner needs the admin, so visitors never download it.
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));

const queryClient = new QueryClient();

const Pages = () => {
  useBackToLanding();
  const location = usePageTransition();
  useScrollToHash(location);
  useVisitCount(location.pathname);
  return (
    <Routes location={location}>
      <Route path="/auth" element={<Navigate to="/admin" replace />} />
      <Route path="/" element={<LandingPage />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="/explore" element={<Navigate to="/home" replace />} />
      <Route path="/wageni" element={<Navigate to="/category/accommodation" replace />} />
      <Route path="/category/safari" element={<SafariPage />} />
      <Route path="/category/safari/:slug" element={<SafariPage />} />
      <Route path="/category/sports" element={<Navigate to="/category/safari?show=ocean" replace />} />
      <Route path="/category/realestate" element={<Navigate to="/category/accommodation" replace />} />
      <Route path="/category/bars" element={<VibePage />} />
      <Route path="/category/local" element={<HeartPage />} />
      <Route path="/photo-credits" element={<PhotoCreditsPage />} />
      <Route path="/category/restaurants" element={<TastyPage />} />
      <Route path="/category/restaurants/:slug" element={<TastyPage />} />
      <Route path="/category/accommodation" element={<PropertyPage />} />
      <Route path="/category/accommodation/:id" element={<PropertyPage />} />
      <Route path="/category/shops" element={<ShopLocalPage />} />
      <Route path="/category/shops/:view" element={<ShopLocalPage />} />
      <Route path="/category/shops/:view/:slug" element={<ShopLocalPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/directory" element={<DirectoryPage />} />
      <Route path="/blog" element={<BlogPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/venue/:id" element={<VenueDetail />} />
      <Route path="/dashboard" element={<UserDashboard />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/bookings" element={<BookingsPage />} />
      <Route path="/messages" element={<MessagesPage />} />
      <Route path="/account" element={<AccountInfoPage />} />
      <Route path="/download" element={<DownloadPage />} />
      <Route path="/pulse" element={<PulsePage />} />
      <Route path="/advertise" element={<AdvertisePage />} />
      <Route path="/terms" element={<TermsPage />} />
      <Route path="/privacy" element={<PrivacyPage />} />
      <Route path="/cookies" element={<CookiesPage />} />
      <Route path="/security" element={<SecurityPage />} />
      <Route path="/admin" element={<Suspense fallback={null}><AdminDashboard /></Suspense>} />
      <Route path="*" element={<NotFound />} />
      <Route element={<SiteLayout />}>
        <Route path="/category/:id" element={<CategoryPage />} />
      </Route>
    </Routes>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner toastOptions={{ style: { background: "#fff", color: "#073B4C", borderColor: "#E4DCCB" } }} />
      <BrowserRouter>
        <DynamicBackground />
        <Pages />
        <PrimaryNavigation />
        <BottomNav />
        <ScrollHint />
        <DemoBanner />
        <FloatingWhatsApp />
        <CookieNotice />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;