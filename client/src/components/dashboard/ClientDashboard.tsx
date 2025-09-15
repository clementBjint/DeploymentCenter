import { 
  Box, 
  Flex, 
  Text, 
  Button,
  Container,
  Input,
  Spinner,
  Alert
} from "@chakra-ui/react";
import { Search, ChevronsUpDown, Plus, AlertTriangle } from "lucide-react";
import { StatusBadge } from "./StatusBadge";
import { useClientDashboardLogic } from "../../hooks/useClientDashboardLogic";
import type { ClientWithSites } from "@shared/schema";

type SortableClientKeys = keyof Pick<ClientWithSites, 'name' | 'tenantId'>;

interface ClientDashboardProps {
  clients: ClientWithSites[];
  onSelectClient: (client: ClientWithSites) => void;
  onAddClient: () => void;
}

// SortableHeader component moved outside to avoid re-declaration
const SortableHeader = ({ 
  columnKey, 
  title, 
  onSort 
}: { 
  columnKey: SortableClientKeys; 
  title: string; 
  onSort: (key: SortableClientKeys) => void;
}) => (
  <Box as="th" color="var(--muted-foreground)" fontSize="xs" fontWeight="medium" textTransform="uppercase" letterSpacing="wider" px="6" py="3" textAlign="left">
    <Button 
      variant="ghost" 
      size="xs" 
      p="0"
      fontWeight="medium"
      color="var(--muted-foreground)"
      _hover={{ color: "var(--foreground)" }}
      onClick={() => onSort(columnKey)} 
      display="flex"
      alignItems="center"
      gap="1"
    >
      {title}
      <ChevronsUpDown size={16} />
    </Button>
  </Box>
);

export const ClientDashboard = ({ clients, onSelectClient, onAddClient }: ClientDashboardProps) => {
  const {
    isLoading,
    error,
    searchTerm,
    setSearchTerm,
    activeFilter,
    setActiveFilter,
    sortedAndFilteredClients,
    requestSort,
    filterTabs,
    refetchClients
  } = useClientDashboardLogic(clients);

  // Handle loading state
  if (isLoading) {
    return (
      <Container maxW="container.2xl" py="6">
        <Text fontSize="2xl" fontWeight="bold" color="var(--foreground)" mb="6">Client Dashboard</Text>
        <Flex justify="center" align="center" py="20">
          <Spinner size="xl" color="var(--accent)" />
        </Flex>
      </Container>
    );
  }

  // Handle error state
  if (error) {
    return (
      <Container maxW="container.2xl" py="6">
        <Text fontSize="2xl" fontWeight="bold" color="var(--foreground)" mb="6">Client Dashboard</Text>
        <Alert.Root status="error" rounded="lg" bg="var(--destructive)" color="var(--destructive-foreground)">
          <AlertTriangle size={20} />
          <Box>
            <Text fontWeight="bold">Error loading clients</Text>
            <Text>{error}</Text>
          </Box>
          <Button ml="auto" variant="outline" borderColor="var(--destructive-foreground)" color="var(--destructive-foreground)" _hover={{ bg: "var(--destructive-foreground)", color: "var(--destructive)" }} onClick={refetchClients}>
            Try Again
          </Button>
        </Alert.Root>
      </Container>
    );
  }

  return (
    <Container maxW="container.2xl" py="6">
      <Text fontSize="2xl" fontWeight="bold" color="var(--foreground)" mb="6">Client Dashboard</Text>
      
      <Box overflow="hidden" rounded="lg" bg="var(--card)" shadow="md" border="1px" borderColor="var(--border)">
        <Box p="4">
          <Flex 
            direction={{ base: 'column', sm: 'row' }} 
            gap="4" 
            align={{ base: 'stretch', sm: 'center' }} 
            justify="space-between"
          >
            <Box borderBottom={{ base: '1px', sm: '0' }} borderColor="var(--border)" pb={{ base: '4', sm: '0' }}>
              <Flex gap="6">
                {filterTabs.map(tab => (
                  <Button
                    key={tab.name}
                    variant="ghost"
                    size="sm"
                    onClick={() => setActiveFilter(tab.status)}
                    color={activeFilter === tab.status ? 'var(--accent-foreground)' : 'var(--muted-foreground)'}
                    borderBottom={activeFilter === tab.status ? '2px solid' : '2px solid transparent'}
                    borderColor={activeFilter === tab.status ? 'var(--accent)' : 'transparent'}
                    rounded="0"
                    _hover={{
                      color: activeFilter === tab.status ? 'var(--accent-foreground)' : 'var(--foreground)',
                      borderColor: activeFilter === tab.status ? 'var(--accent)' : 'var(--border)'
                    }}
                    px="3"
                    py="2"
                  >
                    {tab.name}
                  </Button>
                ))}
              </Flex>
            </Box>
            
            <Flex align="center" gap="4">
              <Box position="relative" maxW="sm">
                <Search 
                  size={20} 
                  style={{
                    position: 'absolute',
                    left: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--muted-foreground)',
                    pointerEvents: 'none'
                  }} 
                />
                <Input
                  placeholder="Search clients or tenant IDs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  pl="10"
                  bg="var(--background)"
                  borderColor="var(--border)"
                  color="var(--foreground)"
                  _placeholder={{ color: 'var(--muted-foreground)' }}
                  _focus={{
                    borderColor: 'var(--ring)',
                    boxShadow: '0 0 0 1px var(--ring)'
                  }}
                />
              </Box>
            </Flex>
          </Flex>
        </Box>
        
        <Box overflowX="auto">
          <Box as="table" w="full">
            <Box as="thead" bg="var(--muted)">
              <Box as="tr">
                <SortableHeader columnKey="name" title="Client" onSort={requestSort} />
                <Box as="th" color="var(--muted-foreground)" fontSize="xs" fontWeight="medium" textTransform="uppercase" letterSpacing="wider" px="6" py="3" textAlign="left">
                  Tenant ID
                </Box>
                <Box as="th" color="var(--muted-foreground)" fontSize="xs" fontWeight="medium" textTransform="uppercase" letterSpacing="wider" px="6" py="3" textAlign="left">
                  Status
                </Box>
                <Box as="th" color="var(--muted-foreground)" fontSize="xs" fontWeight="medium" textTransform="uppercase" letterSpacing="wider" px="6" py="3" textAlign="left">
                  Sites
                </Box>
                <Box as="th" position="relative" px="6" py="3">
                  <Text position="absolute" left="-10000px" top="auto" w="1px" h="1px" overflow="hidden">View</Text>
                </Box>
              </Box>
            </Box>
            <Box as="tbody" bg="var(--card)">
              {sortedAndFilteredClients.map(client => (
                <Box as="tr" key={client.id} _hover={{ bg: 'var(--muted)' }}>
                  <Box as="td" whiteSpace="nowrap" px="6" py="4">
                    <Text fontSize="sm" fontWeight="medium" color="var(--foreground)">
                      {client.name}
                    </Text>
                  </Box>
                  <Box as="td" whiteSpace="nowrap" px="6" py="4">
                    <Text fontSize="sm" color="var(--muted-foreground)">
                      {client.tenantId}
                    </Text>
                  </Box>
                  <Box as="td" whiteSpace="nowrap" px="6" py="4">
                    <StatusBadge status={client.overallStatus} />
                  </Box>
                  <Box as="td" whiteSpace="nowrap" px="6" py="4">
                    <Text fontSize="sm" color="var(--muted-foreground)">
                      {client.sites.length}
                    </Text>
                  </Box>
                  <Box as="td" whiteSpace="nowrap" textAlign="right" px="6" py="4">
                    <Button
                      variant="ghost"
                      size="sm"
                      color="var(--accent-foreground)"
                      _hover={{ color: 'var(--foreground)', bg: 'var(--accent)' }}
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
            <Text fontSize="sm" color="var(--muted-foreground)">
              No clients match the current filter.
            </Text>
          </Box>
        )}
      </Box>
    </Container>
  );
};