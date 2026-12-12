import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppRoutes } from "@/routes/AppRoutes";
import { AgentConciergeProvider } from "@/context/AgentConciergeContext";
import { AgentSpotlightOverlay } from "@/components/agent/AgentSpotlightOverlay";
import { SalesConcierge } from "@/components/agent/SalesConcierge";

const queryClient = new QueryClient();

const App = () => (
  <MotionConfig reducedMotion="user">
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Sonner position="bottom-left" />
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <AgentConciergeProvider>
            <AppRoutes />
            <AgentSpotlightOverlay />
            <SalesConcierge />
          </AgentConciergeProvider>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </MotionConfig>
);

export default App;
