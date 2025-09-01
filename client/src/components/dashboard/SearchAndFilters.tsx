import { 
  Box, 
  Flex, 
  HStack, 
  Input, 
  Select, 
  Button 
} from "@chakra-ui/react";
import { Search, Plus } from "lucide-react";

interface SearchAndFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  statusFilter: string;
  onStatusFilterChange: (value: string) => void;
  onAddClient: () => void;
}

export const SearchAndFilters = ({ 
  searchTerm, 
  onSearchChange, 
  statusFilter, 
  onStatusFilterChange, 
  onAddClient 
}: SearchAndFiltersProps) => (
  <Box mb="6">
    <Flex 
      direction={{ base: 'column', md: 'row' }} 
      gap="4" 
      align={{ base: 'stretch', md: 'center' }} 
      justify="space-between"
    >
      <HStack gap="4" flex="1">
        <Box position="relative" maxW="400px">
          <Search 
            size={16} 
            style={{
              position: 'absolute',
              left: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#718096',
              pointerEvents: 'none'
            }} 
          />
          <Input
            placeholder="Search clients, sites, or packages..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            data-testid="input-search"
            ps="40px"
          />
        </Box>
        
        <select
          value={statusFilter}
          onChange={(e) => onStatusFilterChange(e.target.value)}
          style={{ maxWidth: '200px', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
          data-testid="select-status-filter"
        >
          <option value="">All Statuses</option>
          <option value="success">Success</option>
          <option value="error">Error</option>
          <option value="in-progress">In Progress</option>
          <option value="queued">Queued</option>
          <option value="outdated">Outdated</option>
        </select>
      </HStack>
      
      <Button
        colorScheme="blue"
        onClick={onAddClient}
        data-testid="button-add-client"
      >
        <Plus size={16} style={{ marginRight: '8px' }} />
        Add Client
      </Button>
    </Flex>
  </Box>
);
