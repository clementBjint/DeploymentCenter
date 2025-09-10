import { createContext, useContext, useState, ReactNode } from 'react';
import type { ClientWithSites } from '@shared/schema';

interface DashboardState {
  selectedClient: ClientWithSites | null;
  clients: ClientWithSites[];
  isLoading: boolean;
  error: string | null;
}

interface DashboardActions {
  setSelectedClient: (client: ClientWithSites | null) => void;
  setClients: (clients: ClientWithSites[]) => void;
  setIsLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  goBackToDashboard: () => void;
}

type DashboardContextType = DashboardState & DashboardActions;

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

interface DashboardProviderProps {
  children: ReactNode;
  initialClients?: ClientWithSites[];
}

export const DashboardProvider = ({ children, initialClients = [] }: DashboardProviderProps) => {
  const [selectedClient, setSelectedClient] = useState<ClientWithSites | null>(null);
  const [clients, setClients] = useState<ClientWithSites[]>(initialClients);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const goBackToDashboard = () => {
    setSelectedClient(null);
  };

  const value: DashboardContextType = {
    // State
    selectedClient,
    clients,
    isLoading,
    error,
    
    // Actions
    setSelectedClient,
    setClients,
    setIsLoading,
    setError,
    goBackToDashboard,
  };

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (context === undefined) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
};