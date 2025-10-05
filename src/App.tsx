import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Team from "./pages/Team";
import Contact from "./pages/Contact";
import PortfolioVicky from "./pages/PortfolioVicky";
import PortfolioMubarak from "./pages/PortfolioMubarak";
import PortfolioPetchKumar from "./pages/PortfolioPetchKumar";
import PortfolioNisar from "./pages/PortfolioNisar";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/team" element={<Team />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/portfoliovicky" element={<PortfolioVicky />} />
            <Route path="/portfoliomubarak" element={<PortfolioMubarak />} />
            <Route path="/portfoliopetchkumar" element={<PortfolioPetchKumar />} />
            <Route path="/portfolionisar" element={<PortfolioNisar />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
