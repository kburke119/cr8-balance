import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Layout from "@/components/layout/Layout";
import AgeGateModal from "@/components/modals/AgeGateModal";

// Pages
import Home from "@/pages/Home";
import Benefits from "@/pages/Benefits";
import FAQ from "@/pages/FAQ";
import Blog from "@/pages/Blog";
import Contact from "@/pages/Contact";
import ShopRedirect from "@/pages/ShopRedirect";
import NotFound from "@/pages/not-found";
import ComingSoon from "@/pages/ComingSoon";

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/benefits" component={Benefits} />
        <Route path="/faq" component={FAQ} />
        <Route path="/blog" component={Blog} />
        <Route path="/blog/:slug" component={Blog} />
        <Route path="/contact" component={Contact} />
        <Route path="/shop" component={ShopRedirect} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  // Coming Soon mode is the default
  // To show full site, set VITE_SHOW_FULL_SITE=true in deployment environment
  const showFullSite = import.meta.env.VITE_SHOW_FULL_SITE === 'true';

  // By default (when env var is not set), show Coming Soon page
  if (!showFullSite) {
    return <ComingSoon />;
  }

  // Only show full site when explicitly enabled
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AgeGateModal />
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
