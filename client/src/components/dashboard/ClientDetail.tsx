import { Box, Flex, Text, Button, Input, Container } from "@chakra-ui/react";
import { 
  ArrowLeft, 
  Search, 
  Edit3, 
  Check, 
  X,
  LayoutGrid,
  Newspaper,
  Languages,
  BarChart3,
  Workflow,
  Shield,
  Pencil
} from "lucide-react";
import { SiteDeployments } from "./SiteDeployments";
import { ErrorModal } from "./ErrorModal";
import { ReadOnlyToggleSwitch } from "./ReadOnlyToggleSwitch";
import { useClientDetailLogic } from "../../hooks/useClientDetailLogic";
import type { ClientWithSites } from "@shared/schema";

interface ClientDetailProps {
  client: ClientWithSites;
  onBack: () => void;
  updateClientData?: (
    clientId: string,
    siteId: string,
    packageId: string,
    newPackageData: any,
  ) => void;
}

export const ClientDetail = ({
  client,
  onBack,
  updateClientData,
}: ClientDetailProps) => {
  const {
    // State
    activeTab,
    siteSearchTerm,
    selectedError,
    isErrorModalOpen,
    processingPackage,

    // Computed values
    availableProducts,
    filteredSites,
    tabs,

    // Actions
    setActiveTab,
    setSiteSearchTerm,
    handleRetry: handleRetryBase,
    handleViewError,
    closeErrorModal,

    // License management
    licenseCount,
    isEditingLicenses,
    tempLicenseCount,
    setTempLicenseCount,
    usedLicenses,
    handleEditLicenses,
    handleSaveLicenses,
    handleCancelLicenseEdit,

    // Configuration management
    isEditingConfig,
    tempConfig,
    setTempConfig,
    handleEditConfig,
    handleSaveConfig,
    handleCancelConfigEdit,
  } = useClientDetailLogic(client);

  const handleRetry = (siteId: string, packageId: string) => {
    handleRetryBase(siteId, packageId, updateClientData);
  };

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
            {tabs.map((tab) => (
              <Button
                key={tab.key}
                variant="ghost"
                onClick={() => setActiveTab(tab.key)}
                color={activeTab === tab.key ? "indigo.600" : "gray.500"}
                borderBottom={
                  activeTab === tab.key ? "2px solid" : "2px solid transparent"
                }
                borderColor={
                  activeTab === tab.key ? "indigo.500" : "transparent"
                }
                rounded="0"
                py="4"
                px="1"
                fontSize="sm"
                fontWeight="medium"
                _hover={{
                  color: activeTab === tab.key ? "indigo.600" : "gray.700",
                  borderColor:
                    activeTab === tab.key ? "indigo.500" : "gray.300",
                }}
              >
                {tab.label}
              </Button>
            ))}
          </Flex>
        </Box>

        <Box mt="6">
          {activeTab === "deployments" && (
            <Box>
              <Box position="relative" maxW="sm" mb="4">
                <Search
                  size={20}
                  style={{
                    position: "absolute",
                    left: "12px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "#A0AEC0",
                    pointerEvents: "none",
                  }}
                />
                <Input
                  placeholder="Search sites by name or URL..."
                  value={siteSearchTerm}
                  onChange={(e) => setSiteSearchTerm(e.target.value)}
                  pl="10"
                  borderColor="gray.300"
                  _focus={{
                    borderColor: "indigo.500",
                    boxShadow: "0 0 0 1px indigo.500",
                  }}
                />
              </Box>

              <Flex direction="column" gap="4">
                {filteredSites.map((site) => (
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

          {activeTab === "products" && (
            <Container maxW="container.xl" p="0">
              <Box bg="white" rounded="lg" shadow="md" overflow="hidden">
                {/* Header Section */}
                <Box p="6" borderBottom="1px" borderColor="gray.200">
                  <Text fontSize="xl" fontWeight="semibold" color="gray.800">
                    Licensed Products
                  </Text>
                  <Text mt="1" fontSize="sm" color="gray.600">
                    Manage product licenses and view license usage for this client.
                  </Text>
                </Box>

                {/* Main Content Area */}
                <Box bg="gray.50" p="6">
                  <Box bg="white" p="8" rounded="lg" border="1px" borderColor="gray.200">
                    {/* License Management Section */}
                    <Box mb="8">
                      <Flex justify="space-between" align="center" mb="4">
                        <Text fontSize="lg" fontWeight="medium" color="gray.900">
                          License Management
                        </Text>
                        <Text fontSize="xs" color="gray.500">
                          Last updated: January 15, 2024 by admin@techcorp.com
                        </Text>
                      </Flex>
                      <Box
                        bg="gray.50"
                        rounded="lg"
                        p="6"
                        border="1px"
                        borderColor="gray.100"
                      >
                        <Flex justify="space-between" align="center">
                          <Box>
                            <Text fontSize="sm" color="gray.500" mb="1">
                              Total Licenses
                            </Text>
                            {isEditingLicenses ? (
                              <Flex align="center" gap="3">
                                <Input
                                  type="number"
                                  value={tempLicenseCount}
                                  onChange={(e) =>
                                    setTempLicenseCount(parseInt(e.target.value) || 0)
                                  }
                                  min={1}
                                  max={1000}
                                  size="lg"
                                  w="120px"
                                  fontSize="3xl"
                                  fontWeight="bold"
                                  color="gray.800"
                                  textAlign="center"
                                  bg="white"
                                />
                                <Flex direction="column" gap="1">
                                  <Button
                                    size="sm"
                                    colorScheme="green"
                                    onClick={handleSaveLicenses}
                                    minW="auto"
                                    p="2"
                                  >
                                    <Check size={14} />
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={handleCancelLicenseEdit}
                                    minW="auto"
                                    p="2"
                                  >
                                    <X size={14} />
                                  </Button>
                                </Flex>
                              </Flex>
                            ) : (
                              <Text
                                fontSize="4xl"
                                fontWeight="bold"
                                color="gray.800"
                                lineHeight="1"
                              >
                                {licenseCount}
                              </Text>
                            )}
                          </Box>
                          {!isEditingLicenses && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={handleEditLicenses}
                              bg="white"
                              border="1px"
                              borderColor="gray.300"
                              color="gray.700"
                              _hover={{ bg: "gray.100" }}
                              shadow="sm"
                              display="flex"
                              alignItems="center"
                              gap="2"
                              px="4"
                              py="2"
                              fontWeight="medium"
                            >
                              <Pencil size={16} />
                              Edit Licenses
                            </Button>
                          )}
                        </Flex>
                      </Box>
                    </Box>

                    {/* Available Products Section */}
                    <Box borderTop="1px" borderColor="gray.200" pt="8">
                      <Text fontSize="lg" fontWeight="medium" color="gray.900" mb="4">
                        Available Products
                      </Text>
                      <Box
                        bg="white"
                        rounded="lg"
                        border="1px"
                        borderColor="gray.200"
                        overflow="hidden"
                      >
                        {availableProducts?.map((product, index) => {
                          const getProductIcon = (productId: string) => {
                            switch (productId) {
                              case 'webparts':
                                return <LayoutGrid size={20} />;
                              case 'newsletter':
                                return <Newspaper size={20} />;
                              case 'translation':
                                return <Languages size={20} />;
                              case 'analytics':
                                return <BarChart3 size={20} />;
                              case 'workflow':
                                return <Workflow size={20} />;
                              case 'security':
                                return <Shield size={20} />;
                              default:
                                return <LayoutGrid size={20} />;
                            }
                          };

                          return (
                            <Flex
                              key={product.id}
                              align="center"
                              justify="space-between"
                              p="5"
                              borderBottom={index < (availableProducts.length - 1) ? "1px" : "none"}
                              borderColor="gray.200"
                              _hover={{ bg: "gray.50" }}
                              transition="all 0.2s"
                              cursor="default"
                            >
                              <Flex align="center" gap="4">
                                <Box 
                                  color="gray.400" 
                                  p="2"
                                  rounded="md"
                                  bg="gray.50"
                                  _hover={{ bg: "gray.100" }}
                                  transition="background 0.2s"
                                >
                                  {getProductIcon(product.id)}
                                </Box>
                                <Text 
                                  fontSize="sm" 
                                  fontWeight="medium" 
                                  color="gray.700"
                                  data-testid={`text-product-${product.id}`}
                                >
                                  {product.name}
                                </Text>
                              </Flex>
                              <ReadOnlyToggleSwitch
                                isChecked={product.licensed}
                                testId={`switch-${product.id}`}
                              />
                            </Flex>
                          );
                        }) || null}
                      </Box>
                    </Box>
                  </Box>
                </Box>
              </Box>
            </Container>
          )}

          {activeTab === "contacts" && (
            <Box bg="white" rounded="lg" p="6" shadow="sm">
              <Box mb="4">
                <Text fontSize="lg" fontWeight="semibold" color="gray.900">
                  Notification Contacts
                </Text>
                <Text mt="1" fontSize="sm" color="gray.500">
                  This list is read-only and automatically synced from HubSpot
                  contacts.
                </Text>
              </Box>

              <Box>
                {client.contacts.map((contact) => (
                  <Flex
                    key={contact.id}
                    justify="space-between"
                    align="center"
                    py="4"
                    borderBottom="1px"
                    borderColor="gray.200"
                    _last={{ borderBottom: "none" }}
                  >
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

          {activeTab === "config" && (
            <Box bg="white" rounded="lg" p="6" shadow="sm">
              <Flex justify="space-between" align="center" mb="4">
                <Box>
                  <Text fontSize="lg" fontWeight="semibold" color="gray.900">
                    Deployment Configuration
                  </Text>
                  <Text mt="1" fontSize="sm" color="gray.500">
                    Core variables for this client's deployment.
                  </Text>
                </Box>
                {!isEditingConfig && (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={handleEditConfig}
                    color="indigo.600"
                    _hover={{ color: "indigo.800", bg: "indigo.50" }}
                    display="flex"
                    alignItems="center"
                    gap="2"
                  >
                    <Edit3 size={16} />
                    Edit
                  </Button>
                )}
                {isEditingConfig && (
                  <Flex gap="2">
                    <Button
                      size="sm"
                      colorScheme="green"
                      onClick={handleSaveConfig}
                    >
                      <Check size={14} />
                      Save
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={handleCancelConfigEdit}
                    >
                      <X size={14} />
                      Cancel
                    </Button>
                  </Flex>
                )}
              </Flex>

              <Box mt="4">
                <Flex
                  justify="space-between"
                  align="center"
                  py="3"
                  borderBottom="1px"
                  borderColor="gray.200"
                >
                  <Text fontSize="sm" fontWeight="medium" color="gray.500">
                    Tenant Name
                  </Text>
                  {isEditingConfig ? (
                    <Input
                      value={tempConfig.tenantName}
                      onChange={(e) =>
                        setTempConfig((prev) => ({
                          ...prev,
                          tenantName: e.target.value,
                        }))
                      }
                      size="sm"
                      w="200px"
                      fontFamily="mono"
                    />
                  ) : (
                    <Text fontSize="sm" color="gray.900" fontFamily="mono">
                      {client.config.tenantName}
                    </Text>
                  )}
                </Flex>

                <Flex
                  justify="space-between"
                  align="center"
                  py="3"
                  borderBottom="1px"
                  borderColor="gray.200"
                >
                  <Text fontSize="sm" fontWeight="medium" color="gray.500">
                    Deployments Active
                  </Text>
                  {isEditingConfig ? (
                    <Button
                      size="sm"
                      colorScheme={tempConfig.isActive ? "green" : "red"}
                      variant={tempConfig.isActive ? "solid" : "outline"}
                      onClick={() =>
                        setTempConfig((prev) => ({
                          ...prev,
                          isActive: !prev.isActive,
                        }))
                      }
                      fontSize="xs"
                      px="3"
                      py="1"
                      h="auto"
                    >
                      {tempConfig.isActive ? "Active" : "Inactive"}
                    </Button>
                  ) : (
                    <Box
                      px="2"
                      py="1"
                      rounded="full"
                      fontSize="xs"
                      fontWeight="semibold"
                      bg={client.config.isActive ? "green.100" : "red.100"}
                      color={client.config.isActive ? "green.800" : "red.800"}
                    >
                      {client.config.isActive ? "Yes" : "No"}
                    </Box>
                  )}
                </Flex>

                <Box py="3">
                  <Text
                    fontSize="sm"
                    fontWeight="medium"
                    color="gray.500"
                    mb="2"
                  >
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
                    {client.sites.map((site) => (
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
        onClose={closeErrorModal}
        error={selectedError?.error || null}
        packageInfo={selectedError?.packageInfo || null}
      />
    </Container>
  );
};
