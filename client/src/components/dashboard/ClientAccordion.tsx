import { 
  Accordion, 
  Box, 
  Flex, 
  VStack, 
  HStack, 
  Heading, 
  Text, 
  Badge 
} from "@chakra-ui/react";
import { Server } from "lucide-react";
import { PackageTable } from "./PackageTable";
import type { ClientWithSites, Package } from "@shared/schema";

interface ClientAccordionProps {
  clients: ClientWithSites[];
  onPackageAction: (action: string, pkg: Package, client: ClientWithSites, site: any) => void;
}

export const ClientAccordion = ({ clients, onPackageAction }: ClientAccordionProps) => (
  <Accordion.Root multiple>
    {clients.map((client) => (
      <Accordion.Item 
        key={client.id}
        value={client.id}
        border="1px" 
        borderColor="gray.200" 
        rounded="lg" 
        mb="4"
        data-testid={`accordion-client-${client.id}`}
      >
        <Accordion.ItemTrigger _expanded={{ bg: 'blue.50' }} p="4">
          <Box flex="1" textAlign="left">
            <Flex align="center" justify="space-between" w="full">
              <VStack align="start" gap="1">
                <Heading size="md" data-testid={`text-client-name-${client.id}`}>{client.name}</Heading>
                <Text fontSize="sm" color="gray.500" data-testid={`text-client-tenant-${client.id}`}>{client.tenantId}</Text>
              </VStack>
              <HStack gap="2">
                <Badge 
                  colorScheme={client.config.isActive ? 'green' : 'red'}
                  variant="subtle"
                  data-testid={`status-client-${client.id}`}
                >
                  {client.config.isActive ? 'Active' : 'Inactive'}
                </Badge>
                <Text fontSize="sm" color="gray.500" data-testid={`text-sites-count-${client.id}`}>
                  {client.sites.length} {client.sites.length === 1 ? 'site' : 'sites'}
                </Text>
              </HStack>
            </Flex>
          </Box>
          <Accordion.ItemIndicator />
        </Accordion.ItemTrigger>
        <Accordion.ItemContent pb="4">
          <VStack gap="6" align="stretch">
            {client.sites.map((site) => (
              <Box 
                key={site.id} 
                p="4" 
                bg="gray.50" 
                rounded="md"
                data-testid={`site-${site.id}`}
              >
                <VStack gap="4" align="stretch">
                  <Flex justify="space-between" align="center">
                    <HStack gap="3">
                      <Server size={20} color="gray.500" />
                      <VStack align="start" gap="1">
                        <Heading size="sm" data-testid={`text-site-name-${site.id}`}>{site.name}</Heading>
                        <Text fontSize="xs" color="blue.500" data-testid={`text-site-url-${site.id}`}>{site.url}</Text>
                      </VStack>
                    </HStack>
                    <Text fontSize="sm" color="gray.500" data-testid={`text-packages-count-${site.id}`}>
                      {site.packages.length} {site.packages.length === 1 ? 'package' : 'packages'}
                    </Text>
                  </Flex>
                  <PackageTable 
                    packages={site.packages} 
                    onAction={(action, pkg) => onPackageAction(action, pkg, client, site)}
                  />
                </VStack>
              </Box>
            ))}
          </VStack>
        </Accordion.ItemContent>
      </Accordion.Item>
    ))}
  </Accordion.Root>
);
