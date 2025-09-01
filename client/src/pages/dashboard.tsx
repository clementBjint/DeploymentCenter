import { useState } from "react";
import { Box } from "@chakra-ui/react";
import { useToast } from "@/hooks/use-toast";
import { Header } from "../components/dashboard/Header";
import { ClientDashboard } from "../components/dashboard/ClientDashboard";
import { ClientDetail } from "../components/dashboard/ClientDetail";
import { AddClientModal } from "../components/dashboard/AddClientModal";
import { initialClientsData } from "../data/mockData";
import type { ClientWithSites } from "@shared/schema";

export default function Dashboard() {
  const [clients, setClients] = useState<ClientWithSites[]>(initialClientsData);
  const [view, setView] = useState<'dashboard' | 'clientDetail'>('dashboard');
  const [selectedClient, setSelectedClient] = useState<ClientWithSites | null>(null);
  const [isAddClientModalOpen, setIsAddClientModalOpen] = useState(false);
  const { toast } = useToast();

  const handleSelectClient = (client: ClientWithSites) => {
    setSelectedClient(client);
    setView('clientDetail');
  };

  const handleBackToDashboard = () => {
    setSelectedClient(null);
    setView('dashboard');
  };

  const updateClientData = (clientId: string, siteId: string, packageId: string, newPackageData: any) => {
    setClients(prevClients => {
      return prevClients.map(client => {
        if (client.id === clientId) {
          const newSites = client.sites.map(site => {
            if (site.id === siteId) {
              const newPackages = site.packages.map(pkg => {
                if (pkg.id === packageId) {
                  return { ...pkg, ...newPackageData };
                }
                return pkg;
              });
              return { ...site, packages: newPackages };
            }
            return site;
          });
          return { ...client, sites: newSites };
        }
        return client;
      });
    });

    // Update selected client if it's the one being updated
    if (selectedClient && selectedClient.id === clientId) {
      const updatedClient = clients.find(c => c.id === clientId);
      if (updatedClient) {
        setSelectedClient(updatedClient);
      }
    }
  };

  const handleAddClient = (newClientData: any) => {
    const newClient: ClientWithSites = {
      id: Date.now().toString(),
      ...newClientData,
      config: {
        tenantName: newClientData.tenantId.split('.')[0],
        isActive: true,
      },
      isActive: true,
      createdAt: new Date(),
      sites: []
    };
    
    setClients(prev => [...prev, newClient]);
    setIsAddClientModalOpen(false);
    toast({
      title: 'Client Added',
      description: `${newClientData.name} has been successfully added.`,
    });
  };

  return (
    <Box minH="100vh" bg="gray.50">
      <Header />
      
      {view === 'dashboard' ? (
        <ClientDashboard 
          clients={clients}
          onSelectClient={handleSelectClient}
          onAddClient={() => setIsAddClientModalOpen(true)}
        />
      ) : (
        selectedClient && (
          <ClientDetail 
            client={selectedClient}
            onBack={handleBackToDashboard}
            updateClientData={updateClientData}
          />
        )
      )}

      <AddClientModal
        isOpen={isAddClientModalOpen}
        onClose={() => setIsAddClientModalOpen(false)}
        onSubmit={handleAddClient}
      />
    </Box>
  );
}