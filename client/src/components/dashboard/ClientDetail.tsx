import { useState } from 'react';
import { 
  Box, 
  Flex, 
  Text, 
  Button, 
  Input,
  Container,
  Grid
} from "@chakra-ui/react";
import { ArrowLeft, Search } from "lucide-react";
import { SiteDeployments } from "./SiteDeployments";
import { ErrorModal } from "./ErrorModal";
import type { ClientWithSites, Package, PackageError } from "@shared/schema";

interface ClientDetailProps {
  client: ClientWithSites;
  onBack: () => void;
  updateClientData?: (clientId: string, siteId: string, packageId: string, newPackageData: any) => void;
}

interface SelectedError {
  error: PackageError;
  packageInfo: Package;
  client: ClientWithSites;
  site: any;
}

export const ClientDetail = ({ client, onBack, updateClientData }: ClientDetailProps) => {
  const [activeTab, setActiveTab] = useState('deployments');
  const [siteSearchTerm, setSiteSearchTerm] = useState('');
  const [selectedError, setSelectedError] = useState<SelectedError | null>(null);
  const [isErrorModalOpen, setIsErrorModalOpen] = useState(false);
  const [processingPackage, setProcessingPackage] = useState<{siteId: string, packageId: string} | null>(null);
  
  // Available products - simple list for read-only view
  const availableProducts = [
    { id: 'prod_webparts', name: 'WebParts Package', licensed: client.licensedProducts.includes('prod_webparts') },
    { id: 'prod_newsletters', name: 'Newsletter Templates', licensed: client.licensedProducts.includes('prod_newsletters') },
    { id: 'prod_translators', name: 'Translation Tools', licensed: client.licensedProducts.includes('prod_translators') },
    { id: 'prod_analytics', name: 'Advanced Analytics', licensed: client.licensedProducts.includes('prod_analytics') },
    { id: 'prod_workflow', name: 'Workflow Automation', licensed: client.licensedProducts.includes('prod_workflow') },
    { id: 'prod_security', name: 'Security Suite', licensed: client.licensedProducts.includes('prod_security') }
  ];

  const handleRetry = (siteId: string, packageId: string) => {
    setProcessingPackage({ siteId, packageId });
    // Simulate API call
    setTimeout(() => {
      if (updateClientData) {
        updateClientData(client.id, siteId, packageId, { 
          status: 'success', 
          installedVersion: '2.6.0' 
        });
      }
      setProcessingPackage(null);
    }, 2000);
  };

  const handleViewError = (pkg: Package, site: any) => {
    if (pkg.error) {
      setSelectedError({ error: pkg.error, packageInfo: pkg, client, site });
      setIsErrorModalOpen(true);
    }
  };

  // Read-only Toggle Switch Component
  const ReadOnlyToggleSwitch = ({ isChecked, testId }: { isChecked: boolean; testId?: string }) => (
    <Box
      bg={isChecked ? 'indigo.500' : 'gray.300'}
      position="relative"
      w="12"
      h="6"
      rounded="full"
      p="1"
      data-testid={testId}
    >
      <Box
        w="4"
        h="4"
        bg="white"
        rounded="full"
        shadow="md"
        transform={isChecked ? 'translateX(24px)' : 'translateX(0px)'}
        transition="transform 0.2s"
      />
    </Box>
  );

  const filteredSites = client.sites.filter(site => 
    site.name.toLowerCase().includes(siteSearchTerm.toLowerCase()) ||
    site.url.toLowerCase().includes(siteSearchTerm.toLowerCase())
  );

  const tabs = [
    { key: 'deployments', label: 'Deployments' },
    { key: 'products', label: 'Licensed Products' },
    { key: 'contacts', label: 'Contacts' },
    { key: 'config', label: 'Configuration' },
  ];

  return (
    <Container maxW="screen.2xl" py="6">
      <Box>
        <Button
          variant="ghost"
          size="sm"
          onClick={onBack}
          mb="4"
          color="indigo.600"
          _hover={{ color: "indigo.800" }}
          display="flex"
          alignItems="center"
          gap="2"
          p="0"
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </Button>
        
        <Box bg="white" rounded="lg" p="6" shadow="sm">
          <Text fontSize="2xl" fontWeight="bold" color="gray.800">
            {client.name}
          </Text>
          <Text fontSize="sm" color="gray.500">
            {client.tenantId}
          </Text>
        </Box>
      </Box>

      <Box mt="6">
        <Box borderBottom="1px" borderColor="gray.200">
          <Flex as="nav" gap="8">
            {tabs.map(tab => (
              <Button
                key={tab.key}
                variant="ghost"
                onClick={() => setActiveTab(tab.key)}
                color={activeTab === tab.key ? 'indigo.600' : 'gray.500'}
                borderBottom={activeTab === tab.key ? '2px solid' : '2px solid transparent'}
                borderColor={activeTab === tab.key ? 'indigo.500' : 'transparent'}
                rounded="0"
                py="4"
                px="1"
                fontSize="sm"
                fontWeight="medium"
                _hover={{
                  color: activeTab === tab.key ? 'indigo.600' : 'gray.700',
                  borderColor: activeTab === tab.key ? 'indigo.500' : 'gray.300'
                }}
              >
                {tab.label}
              </Button>
            ))}
          </Flex>
        </Box>

        <Box mt="6">
          {activeTab === 'deployments' && (
            <Box>
              <Box position="relative" maxW="sm" mb="4">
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
                  placeholder="Search sites by name or URL..."
                  value={siteSearchTerm}
                  onChange={(e) => setSiteSearchTerm(e.target.value)}
                  pl="10"
                  borderColor="gray.300"
                  _focus={{
                    borderColor: 'indigo.500',
                    boxShadow: '0 0 0 1px indigo.500'
                  }}
                />
              </Box>
              
              <Flex direction="column" gap="4">
                {filteredSites.map(site => (
                  <SiteDeployments 
                    key={site.id} 
                    site={site}
                    onRetry={handleRetry}
                    onViewError={handleViewError}
                    processingPackage={processingPackage}
                  />
                ))}
              </Flex>
            </Box>
          )}
          
          {activeTab === 'products' && (
            <Box bg="white" rounded="lg" p="6" shadow="sm">
              <Text fontSize="lg" fontWeight="semibold" color="gray.900">
                Licensed Products
              </Text>
              <Text mt="1" fontSize="sm" color="gray.500">
                This is a read-only view of all available products and the client's current licenses.
              </Text>
              
              <Box mt="6">
                {availableProducts?.map(product => (
                  <Flex 
                    key={product.id} 
                    justify="space-between" 
                    align="center" 
                    py="4" 
                    borderBottom="1px" 
                    borderColor="gray.200" 
                    _last={{ borderBottom: 'none' }}
                  >
                    <Text fontWeight="medium" color="gray.900">
                      {product.name}
                    </Text>
                    <ReadOnlyToggleSwitch
                      isChecked={product.licensed}
                      testId={`switch-${product.id}`}
                    />
                  </Flex>
                )) || null}
              </Box>
            </Box>
          )}
          
          {activeTab === 'contacts' && (
            <Box bg="white" rounded="lg" p="6" shadow="sm">
              <Flex justify="space-between" align="center" mb="4">
                <Box>
                  <Text fontSize="lg" fontWeight="semibold" color="gray.900">
                    Notification Contacts
                  </Text>
                  <Text mt="1" fontSize="sm" color="gray.500">
                    These contacts will be notified of deployment failures.
                  </Text>
                </Box>
                <Button colorScheme="blue" size="sm">
                  Add Contact
                </Button>
              </Flex>
              
              <Box>
                {client.contacts.map(contact => (
                  <Flex key={contact.id} justify="space-between" align="center" py="4" borderBottom="1px" borderColor="gray.200" _last={{ borderBottom: 'none' }}>
                    <Box>
                      <Text fontWeight="medium" color="gray.900">
                        {contact.name}
                      </Text>
                      <Text fontSize="sm" color="gray.500">
                        {contact.email}
                      </Text>
                    </Box>
                    <Box
                      bg="gray.100"
                      px="3"
                      py="1"
                      rounded="full"
                      fontSize="xs"
                      fontWeight="medium"
                      color="gray.600"
                    >
                      {contact.role}
                    </Box>
                  </Flex>
                ))}
              </Box>
            </Box>
          )}
          
          {activeTab === 'config' && (
            <Box bg="white" rounded="lg" p="6" shadow="sm">
              <Text fontSize="lg" fontWeight="semibold" color="gray.900">
                Deployment Configuration
              </Text>
              <Text mt="1" fontSize="sm" color="gray.500">
                Core variables for this client's deployment.
              </Text>
              
              <Box mt="4">
                <Flex justify="space-between" py="3" borderBottom="1px" borderColor="gray.200">
                  <Text fontSize="sm" fontWeight="medium" color="gray.500">
                    Tenant Name
                  </Text>
                  <Text fontSize="sm" color="gray.900" fontFamily="mono">
                    {client.config.tenantName}
                  </Text>
                </Flex>
                
                <Flex justify="space-between" align="center" py="3" borderBottom="1px" borderColor="gray.200">
                  <Text fontSize="sm" fontWeight="medium" color="gray.500">
                    Deployments Active
                  </Text>
                  <Box
                    px="2"
                    py="1"
                    rounded="full"
                    fontSize="xs"
                    fontWeight="semibold"
                    bg={client.config.isActive ? 'green.100' : 'red.100'}
                    color={client.config.isActive ? 'green.800' : 'red.800'}
                  >
                    {client.config.isActive ? 'Yes' : 'No'}
                  </Box>
                </Flex>
                
                <Box py="3">
                  <Text fontSize="sm" fontWeight="medium" color="gray.500" mb="2">
                    Deployment Sites (App Catalogs)
                  </Text>
                  <Box
                    bg="gray.50"
                    p="3"
                    rounded="md"
                    fontSize="xs"
                    fontFamily="mono"
                    color="gray.900"
                  >
                    {client.sites.map(site => (
                      <Box key={site.id} mb="1">
                        {site.url}
                      </Box>
                    ))}
                  </Box>
                </Box>
              </Box>
            </Box>
          )}
        </Box>
      </Box>

      <ErrorModal
        isOpen={isErrorModalOpen}
        onClose={() => setIsErrorModalOpen(false)}
        error={selectedError?.error || null}
        packageInfo={selectedError?.packageInfo || null}
      />
    </Container>
  );
};