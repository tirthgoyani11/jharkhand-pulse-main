import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import { Dashboard } from "./pages/Dashboard";
import { TouristAnalyticsPage } from "./pages/TouristAnalyticsPage";
import { RevenueTrackingPage } from "./pages/RevenueTrackingPage";
import { SafetyMonitoringPage } from "./pages/SafetyMonitoringPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/analytics" element={<TouristAnalyticsPage />} />
          <Route path="/revenue" element={<RevenueTrackingPage />} />
          <Route path="/safety" element={<SafetyMonitoringPage />} />
          <Route path="/economy" element={<div className="p-6 text-center"><h2 className="text-2xl font-bold text-govNavy">Local Economy Analytics - Coming Soon</h2></div>} />
          <Route path="/homestay" element={<div className="p-6 text-center"><h2 className="text-2xl font-bold text-govNavy">Homestay Management - Coming Soon</h2></div>} />
          <Route path="/marketplace" element={<div className="p-6 text-center"><h2 className="text-2xl font-bold text-govNavy">Marketplace Analytics - Coming Soon</h2></div>} />
          <Route path="/transport" element={<div className="p-6 text-center"><h2 className="text-2xl font-bold text-govNavy">Transport Analytics - Coming Soon</h2></div>} />
          <Route path="/sentiment" element={<div className="p-6 text-center"><h2 className="text-2xl font-bold text-govNavy">Sentiment Analysis - Coming Soon</h2></div>} />
          <Route path="/events" element={<div className="p-6 text-center"><h2 className="text-2xl font-bold text-govNavy">Events & Festivals - Coming Soon</h2></div>} />
          <Route path="/admin" element={<div className="p-6 text-center"><h2 className="text-2xl font-bold text-govNavy">Admin Tools - Coming Soon</h2></div>} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
