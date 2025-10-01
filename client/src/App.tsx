import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { ChakraProvider, createSystem, defaultConfig } from "@chakra-ui/react";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Dashboard from "@/pages/dashboard";
import ReleaseStatus from "@/pages/release-status";
import OperationalHealth from "@/pages/operational-health";
import BusinessInsights from "@/pages/business-insights";
import NotFound from "@/pages/not-found";

const system = createSystem(defaultConfig);

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/release-status" component={ReleaseStatus} />
      <Route path="/operational-health" component={OperationalHealth} />
      <Route path="/business-insights" component={BusinessInsights} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ChakraProvider value={system}>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ChakraProvider>
    </QueryClientProvider>
  );
}

export default App;
