import { useState } from "react";
import { Box } from "@chakra-ui/react";
import { useToast } from "@/hooks/use-toast";
import { Header } from "../components/dashboard/Header";
import { ClientDashboard } from "../components/dashboard/ClientDashboard";
import { AddClientModal } from "../components/dashboard/AddClientModal";
import { initialClientsData } from "../data/mockData";
import type { ClientWithSites } from "@shared/schema";

export default function Dashboard() {
  const [clients, setClients] = useState<ClientWithSites[]>(initialClientsData);
  const [isAddClientModalOpen, setIsAddClientModalOpen] = useState(false);
  const { toast } = useToast();

  const handleSelectClient = (client: ClientWithSites) => {
    toast({
      title: 'Client Selected',
      description: `Viewing details for ${client.name}`,
    });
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
      <ClientDashboard 
        clients={clients}
        onSelectClient={handleSelectClient}
        onAddClient={() => setIsAddClientModalOpen(true)}
      />

      <AddClientModal
        isOpen={isAddClientModalOpen}
        onClose={() => setIsAddClientModalOpen(false)}
        onSubmit={handleAddClient}
      />
    </Box>
  );
}