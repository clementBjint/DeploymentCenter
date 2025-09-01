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
  
  // Available products with descriptions and current license status
  const availableProducts = [
    {
      id: 'prod_webparts',
      name: 'WebParts Package',
      description: 'Collection of custom SharePoint web parts for enhanced functionality',
      category: 'SharePoint Extensions',
      licensed: client.licensedProducts.includes('prod_webparts'),
      price: '$49/month',
      features: ['Custom Components', 'Advanced Layout', 'Integration APIs']
    },
    {
      id: 'prod_newsletters',
      name: 'Newsletter Templates',
      description: 'Professional email newsletter templates and automation tools',
      category: 'Communication',
      licensed: client.licensedProducts.includes('prod_newsletters'),
      price: '$29/month',
      features: ['Email Templates', 'Automation', 'Analytics']
    },
    {
      id: 'prod_translators',
      name: 'Translation Tools',
      description: 'Multi-language translation and localization utilities',
      category: 'Localization',
      licensed: client.licensedProducts.includes('prod_translators'),
      price: '$39/month',
      features: ['Auto Translation', '50+ Languages', 'Content Management']
    },
    {
      id: 'prod_analytics',
      name: 'Advanced Analytics',
      description: 'Comprehensive usage analytics and reporting dashboard',
      category: 'Analytics',
      licensed: client.licensedProducts.includes('prod_analytics'),
      price: '$59/month',
      features: ['Usage Reports', 'Real-time Data', 'Custom Dashboards']
    },
    {
      id: 'prod_workflow',
      name: 'Workflow Automation',
      description: 'Automated business process workflows and approvals',
      category: 'Automation',
      licensed: client.licensedProducts.includes('prod_workflow'),
      price: '$69/month',
      features: ['Process Automation', 'Approval Flows', 'Custom Triggers']
    },
    {
      id: 'prod_security',
      name: 'Security Suite',
      description: 'Enhanced security features and compliance tools',
      category: 'Security',
      licensed: client.licensedProducts.includes('prod_security'),
      price: '$79/month',
      features: ['Access Controls', 'Audit Logs', 'Compliance Reports']
    }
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

  const handleProductToggle = (productId: string, enabled: boolean) => {
    // In a real app, this would make an API call to update the client's licenses
    console.log(`${enabled ? 'Enabling' : 'Disabling'} product ${productId} for client ${client.name}`);
  };

  // Custom Toggle Switch Component
  const ToggleSwitch = ({ isChecked, onChange, testId }: { isChecked: boolean; onChange: (checked: boolean) => void; testId?: string }) => (
    <Button
      onClick={() => onChange(!isChecked)}
      bg={isChecked ? 'indigo.500' : 'gray.300'}
      _hover={{ bg: isChecked ? 'indigo.600' : 'gray.400' }}
      position="relative"
      w="12"
      h="6"
      rounded="full"
      p="1"
      transition="all 0.2s"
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
    </Button>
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
              <Flex justify="space-between" align="center" mb="4">
                <Box>
                  <Text fontSize="lg" fontWeight="semibold" color="gray.900">
                    Licensed Products
                  </Text>
                  <Text mt="1" fontSize="sm" color="gray.500">
                    Manage {client.name}'s product licenses and access permissions.
                  </Text>
                </Box>
                <Box
                  px="3"
                  py="1"
                  bg="indigo.50"
                  color="indigo.700"
                  rounded="full"
                  fontSize="sm"
                  fontWeight="medium"
                >
                  {availableProducts.filter(p => p.licensed).length} of {availableProducts.length} licensed
                </Box>
              </Flex>

              <Grid templateColumns="repeat(auto-fit, minmax(400px, 1fr))" gap="4" mt="6">
                {availableProducts.map(product => (
                  <Box
                    key={product.id}
                    border="1px"
                    borderColor="gray.200"
                    rounded="lg"
                    p="4"
                    _hover={{ borderColor: 'gray.300', bg: 'gray.50' }}
                    transition="all 0.2s"
                    position="relative"
                  >
                    <Flex justify="space-between" align="flex-start" mb="3">
                      <Box flex="1">
                        <Flex align="center" gap="2" mb="1">
                          <Text fontWeight="semibold" color="gray.900" fontSize="md">
                            {product.name}
                          </Text>
                          <Box
                            px="2"
                            py="1"
                            bg={product.licensed ? 'green.100' : 'gray.100'}
                            color={product.licensed ? 'green.800' : 'gray.600'}
                            rounded="full"
                            fontSize="xs"
                            fontWeight="medium"
                          >
                            {product.licensed ? 'Licensed' : 'Available'}
                          </Box>
                        </Flex>
                        <Text fontSize="xs" color="gray.500" mb="2" textTransform="uppercase" letterSpacing="wider">
                          {product.category}
                        </Text>
                        <Text fontSize="sm" color="gray.600" lineHeight="1.5">
                          {product.description}
                        </Text>
                      </Box>
                      <ToggleSwitch
                        isChecked={product.licensed}
                        onChange={(checked) => handleProductToggle(product.id, checked)}
                        testId={`switch-${product.id}`}
                      />
                    </Flex>

                    <Box mt="3" pt="3" borderTop="1px" borderColor="gray.100">
                      <Flex justify="space-between" align="center" mb="2">
                        <Text fontSize="sm" fontWeight="medium" color="gray.700">
                          Key Features
                        </Text>
                        <Text fontSize="sm" fontWeight="semibold" color="indigo.600">
                          {product.price}
                        </Text>
                      </Flex>
                      <Flex gap="2" flexWrap="wrap">
                        {product.features.map((feature, index) => (
                          <Box
                            key={index}
                            px="2"
                            py="1"
                            bg="gray.100"
                            color="gray.700"
                            rounded="md"
                            fontSize="xs"
                            fontWeight="medium"
                          >
                            {feature}
                          </Box>
                        ))}
                      </Flex>
                    </Box>

                    {product.licensed && (
                      <Box
                        position="absolute"
                        top="2"
                        right="2"
                        w="2"
                        h="2"
                        bg="green.400"
                        rounded="full"
                      />
                    )}
                  </Box>
                ))}
              </Grid>

              <Box mt="6" pt="4" borderTop="1px" borderColor="gray.200">
                <Flex justify="space-between" align="center">
                  <Box>
                    <Text fontSize="sm" fontWeight="medium" color="gray.900">
                      Total Monthly Cost
                    </Text>
                    <Text fontSize="xs" color="gray.500">
                      Based on currently licensed products
                    </Text>
                  </Box>
                  <Box textAlign="right">
                    <Text fontSize="2xl" fontWeight="bold" color="indigo.600">
                      ${availableProducts
                        .filter(p => p.licensed)
                        .reduce((total, product) => total + parseInt(product.price.replace(/[^0-9]/g, '')), 0)
                      }
                    </Text>
                    <Text fontSize="sm" color="gray.500">
                      per month
                    </Text>
                  </Box>
                </Flex>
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