import { useState, useMemo } from "react";
import { Box, Container, Flex, Heading, Text } from "@chakra-ui/react";
import { useToast } from "@/hooks/use-toast";
import { Header } from "../components/dashboard/Header";
import { DashboardStats } from "../components/dashboard/DashboardStats";
import { SearchAndFilters } from "../components/dashboard/SearchAndFilters";
import { ClientAccordion } from "../components/dashboard/ClientAccordion";
import { ErrorModal } from "../components/dashboard/ErrorModal";
import { AddClientModal } from "../components/dashboard/AddClientModal";
import { initialClientsData } from "../data/mockData";
import type { ClientWithSites, Package, PackageError } from "@shared/schema";

interface SelectedError {
  error: PackageError;
  packageInfo: Package;
  client: ClientWithSites;
  site: any;
}

export default function Dashboard() {
  const [clients, setClients] = useState<ClientWithSites[]>(initialClientsData);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [selectedError, setSelectedError] = useState<SelectedError | null>(null);
  
  const [isErrorModalOpen, setIsErrorModalOpen] = useState(false);
  const [isAddClientModalOpen, setIsAddClientModalOpen] = useState(false);
  
  const onErrorModalOpen = () => setIsErrorModalOpen(true);
  const onErrorModalClose = () => setIsErrorModalOpen(false);
  const onAddClientModalOpen = () => setIsAddClientModalOpen(true);
  const onAddClientModalClose = () => setIsAddClientModalOpen(false);
  
  const { toast } = useToast();

  const filteredClients = useMemo(() => {
    return clients.filter(client => {
      const matchesSearch = searchTerm === '' || 
        client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.tenantId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.sites.some(site => 
          site.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          site.packages.some(pkg => 
            pkg.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            pkg.name.toLowerCase().includes(searchTerm.toLowerCase())
          )
        );

      const matchesStatus = statusFilter === '' ||
        client.sites.some(site => 
          site.packages.some(pkg => pkg.status === statusFilter)
        );

      return matchesSearch && matchesStatus;
    });
  }, [clients, searchTerm, statusFilter]);

  const handlePackageAction = (action: string, pkg: Package, client: ClientWithSites, site: any) => {
    switch (action) {
      case 'viewError':
        if (pkg.error) {
          setSelectedError({ error: pkg.error, packageInfo: pkg, client, site });
          onErrorModalOpen();
        }
        break;
      case 'update':
        toast({
          title: 'Update Initiated',
          description: `Updating ${pkg.title} to version ${pkg.latestVersion}`,
        });
        break;
      case 'details':
        toast({
          title: 'Package Details',
          description: `Viewing details for ${pkg.title}`,
        });
        break;
      case 'download':
        toast({
          title: 'Download Started',
          description: `Downloading ${pkg.title}`,
        });
        break;
      case 'remove':
        toast({
          title: 'Package Removed',
          description: `${pkg.title} has been removed`,
          variant: "destructive",
        });
        break;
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
    toast({
      title: 'Client Added',
      description: `${newClientData.name} has been successfully added.`,
    });
  };

  return (
    <Box minH="100vh" bg="gray.50">
      <Header />
      
      <Container maxW="8xl" py="8" px={{ base: 4, sm: 6, lg: 8 }}>
        <DashboardStats clients={clients} />
        
        <SearchAndFilters
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          onAddClient={onAddClientModalOpen}
        />
        
        <Box>
          <Flex justify="space-between" align="center" mb="6">
            <Heading size="lg" data-testid="heading-client-management">Client Management</Heading>
            <Text fontSize="sm" color="gray.500" data-testid="text-clients-count">
              {filteredClients.length} of {clients.length} clients
            </Text>
          </Flex>
          
          {filteredClients.length === 0 ? (
            <Box 
              bg="white" 
              p="12" 
              rounded="lg" 
              shadow="sm" 
              border="1px" 
              borderColor="gray.200"
              textAlign="center"
              data-testid="empty-state"
            >
              <Text color="gray.500" fontSize="lg">
                No clients found matching your search criteria.
              </Text>
            </Box>
          ) : (
            <ClientAccordion 
              clients={filteredClients} 
              onPackageAction={handlePackageAction}
            />
          )}
        </Box>
      </Container>

      <ErrorModal
        isOpen={isErrorModalOpen}
        onClose={onErrorModalClose}
        error={selectedError?.error || null}
        packageInfo={selectedError?.packageInfo || null}
      />

      <AddClientModal
        isOpen={isAddClientModalOpen}
        onClose={onAddClientModalClose}
        onSubmit={handleAddClient}
      />
    </Box>
  );
}
