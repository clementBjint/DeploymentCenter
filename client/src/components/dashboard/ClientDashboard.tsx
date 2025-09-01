import { useState, useMemo } from 'react';
import { 
  Box, 
  Flex, 
  Text, 
  Button, 
  Input,
  Container
} from "@chakra-ui/react";
import { Search, ChevronsUpDown, Plus } from "lucide-react";
import { StatusBadge } from "./StatusBadge";
import type { ClientWithSites } from "@shared/schema";

interface ClientDashboardProps {
  clients: ClientWithSites[];
  onSelectClient: (client: ClientWithSites) => void;
  onAddClient: () => void;
}

export const ClientDashboard = ({ clients, onSelectClient, onAddClient }: ClientDashboardProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'ascending' });

  const getOverallStatus = (client: ClientWithSites) => {
    const statuses = client.sites.flatMap(s => s.packages.map(p => p.status));
    if (statuses.includes('error')) return 'error';
    if (statuses.includes('in-progress')) return 'in-progress';
    if (statuses.includes('outdated')) return 'outdated';
    return 'up-to-date';
  };
  
  const clientsWithStatus = clients.map(c => ({...c, overallStatus: getOverallStatus(c)}));

  const sortedAndFilteredClients = useMemo(() => {
    let sortableItems = [...clientsWithStatus];
    
    // Filter logic
    sortableItems = sortableItems.filter(client => {
        const matchesFilter = activeFilter === 'all' || client.overallStatus === activeFilter;
        const matchesSearch = client.name.toLowerCase().includes(searchTerm.toLowerCase()) || client.tenantId.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    // Sort logic
    if (sortConfig.key !== null) {
      sortableItems.sort((a, b) => {
        const aValue = sortConfig.key === 'name' ? a.name : a.tenantId;
        const bValue = sortConfig.key === 'name' ? b.name : b.tenantId;
        
        if (aValue < bValue) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [clientsWithStatus, searchTerm, activeFilter, sortConfig]);

  const requestSort = (key: string) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  const filterTabs = [
    { name: 'All', status: 'all' },
    { name: 'Error', status: 'error' },
    { name: 'Outdated', status: 'outdated' },
    { name: 'In Progress', status: 'in-progress' },
  ];

  const SortableHeader = ({ columnKey, title }: { columnKey: string, title: string }) => (
    <Box as="th" color="gray.500" fontSize="xs" fontWeight="medium" textTransform="uppercase" letterSpacing="wider" px="6" py="3" textAlign="left">
      <Button 
        variant="ghost" 
        size="xs" 
        p="0"
        fontWeight="medium"
        onClick={() => requestSort(columnKey)} 
        display="flex"
        alignItems="center"
        gap="1"
      >
        {title}
        <ChevronsUpDown size={16} />
      </Button>
    </Box>
  );

  return (
    <Container maxW="screen.2xl" py="6">
      <Text fontSize="2xl" fontWeight="bold" color="gray.800" mb="6">Client Dashboard</Text>
      
      <Box overflow="hidden" rounded="lg" bg="white" shadow="md">
        <Box p="4">
          <Flex 
            direction={{ base: 'column', sm: 'row' }} 
            gap="4" 
            align={{ base: 'stretch', sm: 'center' }} 
            justify="space-between"
          >
            <Box borderBottom={{ base: '1px', sm: '0' }} borderColor="gray.200" pb={{ base: '4', sm: '0' }}>
              <Flex gap="6">
                {filterTabs.map(tab => (
                  <Button
                    key={tab.name}
                    variant="ghost"
                    size="sm"
                    onClick={() => setActiveFilter(tab.status)}
                    color={activeFilter === tab.status ? 'indigo.600' : 'gray.500'}
                    borderBottom={activeFilter === tab.status ? '2px solid' : '2px solid transparent'}
                    borderColor={activeFilter === tab.status ? 'indigo.500' : 'transparent'}
                    rounded="0"
                    _hover={{
                      color: activeFilter === tab.status ? 'indigo.600' : 'gray.700',
                      borderColor: activeFilter === tab.status ? 'indigo.500' : 'gray.300'
                    }}
                  >
                    {tab.name}
                  </Button>
                ))}
              </Flex>
            </Box>
            
            <Flex align="center" gap="4">
              <Box position="relative">
                <Search 
                  size={20} 
                  style={{
                    position: 'absolute',
                    left: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: '#A0AEC0',
                    pointerEvents: 'none'
                  }} 
                />
                <Input
                  placeholder="Search clients..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  pl="10"
                  maxW="sm"
                  borderColor="gray.300"
                  _focus={{
                    borderColor: 'indigo.500',
                    boxShadow: '0 0 0 1px indigo.500'
                  }}
                />
              </Box>
              
              <Button
                colorScheme="blue"
                onClick={onAddClient}
                data-testid="button-add-client"
                display="flex"
                alignItems="center"
                gap="2"
              >
                <Plus size={16} />
                Add Client
              </Button>
            </Flex>
          </Flex>
        </Box>
        
        <Box overflowX="auto">
          <Box as="table" w="full">
            <Box as="thead" bg="gray.50">
              <Box as="tr">
                <SortableHeader columnKey="name" title="Client" />
                <Box as="th" color="gray.500" fontSize="xs" fontWeight="medium" textTransform="uppercase" letterSpacing="wider" px="6" py="3" textAlign="left">
                  Tenant ID
                </Box>
                <Box as="th" color="gray.500" fontSize="xs" fontWeight="medium" textTransform="uppercase" letterSpacing="wider" px="6" py="3" textAlign="left">
                  Status
                </Box>
                <Box as="th" color="gray.500" fontSize="xs" fontWeight="medium" textTransform="uppercase" letterSpacing="wider" px="6" py="3" textAlign="left">
                  Sites
                </Box>
                <Box as="th" position="relative" px="6" py="3">
                  <Text srOnly>View</Text>
                </Box>
              </Box>
            </Box>
            <Box as="tbody" bg="white">
              {sortedAndFilteredClients.map(client => (
                <Box as="tr" key={client.id} _hover={{ bg: 'gray.50' }}>
                  <Box as="td" whiteSpace="nowrap" px="6" py="4">
                    <Text fontSize="sm" fontWeight="medium" color="gray.900">
                      {client.name}
                    </Text>
                  </Box>
                  <Box as="td" whiteSpace="nowrap" px="6" py="4">
                    <Text fontSize="sm" color="gray.500">
                      {client.tenantId}
                    </Text>
                  </Box>
                  <Box as="td" whiteSpace="nowrap" px="6" py="4">
                    <StatusBadge status={client.overallStatus as any} />
                  </Box>
                  <Box as="td" whiteSpace="nowrap" px="6" py="4">
                    <Text fontSize="sm" color="gray.500">
                      {client.sites.length}
                    </Text>
                  </Box>
                  <Box as="td" whiteSpace="nowrap" textAlign="right" px="6" py="4">
                    <Button
                      variant="plain"
                      size="sm"
                      color="indigo.600"
                      _hover={{ color: 'indigo.900' }}
                      onClick={() => onSelectClient(client)}
                    >
                      View Details
                    </Button>
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
        
        {sortedAndFilteredClients.length === 0 && (
          <Box p="6" textAlign="center">
            <Text fontSize="sm" color="gray.500">
              No clients match the current filter.
            </Text>
          </Box>
        )}
      </Box>
    </Container>
  );
};