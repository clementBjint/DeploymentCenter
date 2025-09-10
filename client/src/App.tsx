import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { ChakraProvider, createSystem, defaultConfig } from "@chakra-ui/react";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Dashboard from "@/pages/dashboard";
import NotFound from "@/pages/not-found";

// Custom theme with brand colors and semantic tokens
const customConfig = {
  ...defaultConfig,
  theme: {
    ...defaultConfig.theme,
    tokens: {
      ...defaultConfig.theme.tokens,
      colors: {
        ...defaultConfig.theme.tokens.colors,
        brand: {
          50: { value: '#eff6ff' },
          100: { value: '#dbeafe' },
          200: { value: '#bfdbfe' },
          300: { value: '#93c5fd' },
          400: { value: '#60a5fa' },
          500: { value: '#3b82f6' },
          600: { value: '#2563eb' },
          700: { value: '#1d4ed8' },
          800: { value: '#1e40af' },
          900: { value: '#1e3a8a' },
        }
      }
    },
    semanticTokens: {
      ...defaultConfig.theme.semanticTokens,
      colors: {
        ...defaultConfig.theme.semanticTokens.colors,
        'text.primary': { value: '{colors.gray.900}' },
        'text.secondary': { value: '{colors.gray.500}' },
        'text.muted': { value: '{colors.gray.400}' },
        'border.subtle': { value: '{colors.gray.200}' },
        'border.default': { value: '{colors.gray.300}' },
        'bg.surface': { value: '{colors.white}' },
        'bg.subtle': { value: '{colors.gray.50}' },
      }
    }
  }
};

const system = createSystem(customConfig);

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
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
