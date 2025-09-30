import { useState } from "react";
import { Box, Flex } from "@chakra-ui/react";
import { useToast } from "@/hooks/use-toast";
import { Header } from "../components/dashboard/Header";
import { Sidebar } from "../components/layout/Sidebar";
import { ClientDashboard } from "../components/dashboard/ClientDashboard";
import { ClientDetail } from "../components/dashboard/ClientDetail";
import { AddClientModal } from "../components/dashboard/AddClientModal";
import { DashboardProvider, useDashboard } from "../contexts/DashboardContext";
import { initialClientsData } from "../data/mockData";
import type { ClientWithSites } from "@shared/schema";

function DashboardContent() {
  const [isAddClientModalOpen, setIsAddClientModalOpen] = useState(false);
  const { toast } = useToast();
  const {
    selectedClient,
    clients,
    setClients,
    setSelectedClient,
    goBackToDashboard
  } = useDashboard();

  const handleSelectClient = (client: ClientWithSites) => {
    setSelectedClient(client);
  };

  const updateClientData = (clientId: string, siteId: string, packageId: string, newPackageData: any) => {
    const updatedClients = clients.map(client => {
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

    setClients(updatedClients);

    // Update selected client if it's the one being updated
    if (selectedClient && selectedClient.id === clientId) {
      const updatedClient = updatedClients.find(c => c.id === clientId);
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
    
    setClients([...clients, newClient]);
    setIsAddClientModalOpen(false);
    toast({
      title: 'Client Added',
      description: `${newClientData.name} has been successfully added.`,
    });
  };

  return (
    <Box minH="100vh" bg="gray.50">
      <Header />
      <Flex>
        <Sidebar />
        <Box flex="1" minH="calc(100vh - 4rem)">
          {!selectedClient ? (
            <ClientDashboard 
              clients={clients}
              onSelectClient={handleSelectClient}
              onAddClient={() => setIsAddClientModalOpen(true)}
            />
          ) : (
            <ClientDetail 
              client={selectedClient}
              onBack={goBackToDashboard}
              updateClientData={updateClientData}
            />
          )}

          <AddClientModal
            isOpen={isAddClientModalOpen}
            onClose={() => setIsAddClientModalOpen(false)}
            onSubmit={handleAddClient}
          />
        </Box>
      </Flex>
    </Box>
  );
}

export default function Dashboard() {
  return (
    <DashboardProvider initialClients={initialClientsData}>
      <DashboardContent />
    </DashboardProvider>
  );
}