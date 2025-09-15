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
          color="var(--accent-foreground)"
          _hover={{ color: "var(--foreground)" }}
          display="flex"
          alignItems="center"
          gap="2"
          p="0"
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </Button>

        <Box bg="var(--card)" rounded="lg" p="6" shadow="sm" border="1px" borderColor="var(--border)">
          <Text fontSize="2xl" fontWeight="bold" color="var(--foreground)">
            {client.name}
          </Text>
          <Text fontSize="sm" color="var(--muted-foreground)">
            {client.tenantId}
          </Text>
        </Box>
      </Box>

      <Box mt="6">
        <Box borderBottom="1px" borderColor="var(--border)">
          <Flex as="nav" gap="8">
            {tabs.map((tab) => (
              <Button
                key={tab.key}
                variant="ghost"
                onClick={() => setActiveTab(tab.key)}
                color={activeTab === tab.key ? "var(--accent-foreground)" : "var(--muted-foreground)"}
                borderBottom={
                  activeTab === tab.key ? "2px solid" : "2px solid transparent"
                }
                borderColor={
                  activeTab === tab.key ? "var(--accent)" : "transparent"
                }
                rounded="0"
                py="4"
                px="1"
                fontSize="sm"
                fontWeight="medium"
                _hover={{
                  color: activeTab === tab.key ? "var(--accent-foreground)" : "var(--foreground)",
                  borderColor:
                    activeTab === tab.key ? "var(--accent)" : "var(--border)",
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
                    color: "var(--muted-foreground)",
                    pointerEvents: "none",
                  }}
                />
                <Input
                  placeholder="Search sites by name or URL..."
                  value={siteSearchTerm}
                  onChange={(e) => setSiteSearchTerm(e.target.value)}
                  pl="10"
                  bg="var(--background)"
                  borderColor="var(--border)"
                  color="var(--foreground)"
                  _placeholder={{ color: "var(--muted-foreground)" }}
                  _focus={{
                    borderColor: "var(--ring)",
                    boxShadow: "0 0 0 1px var(--ring)",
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
              <Box bg="var(--card)" rounded="lg" shadow="md" overflow="hidden" border="1px" borderColor="var(--border)">
                {/* Header Section */}
                <Box p="6" borderBottom="1px" borderColor="var(--border)">
                  <Text fontSize="xl" fontWeight="semibold" color="var(--foreground)">
                    Licensed Products
                  </Text>
                  <Text mt="1" fontSize="sm" color="var(--muted-foreground)">
                    Manage product licenses and view license usage for this client.
                  </Text>
                </Box>

                {/* Main Content Area */}
                <Box bg="var(--muted)" p="6">
                  <Box bg="var(--card)" p="8" rounded="lg" border="1px" borderColor="var(--border)">
                    {/* License Management Section */}
                    <Box mb="8">
                      <Flex justify="space-between" align="center" mb="4">
                        <Text fontSize="lg" fontWeight="medium" color="var(--foreground)">
                          License Management
                        </Text>
                        <Text fontSize="xs" color="var(--muted-foreground)">
                          Last updated: January 15, 2024 by admin@techcorp.com
                        </Text>
                      </Flex>
                      <Box
                        bg="var(--muted)"
                        rounded="lg"
                        p="6"
                        border="1px"
                        borderColor="var(--border)"
                      >
                        <Flex justify="space-between" align="center">
                          <Box>
                            <Text fontSize="sm" color="var(--muted-foreground)" mb="1">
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
                                  color="var(--foreground)"
                                  textAlign="center"
                                  bg="var(--background)"
                                  borderColor="var(--border)"
                                />
                                <Flex direction="column" gap="1">
                                  <Button
                                    size="sm"
                                    bg="var(--primary)"
                                    color="var(--primary-foreground)"
                                    _hover={{ bg: "var(--primary)", opacity: 0.8 }}
                                    onClick={handleSaveLicenses}
                                    minW="auto"
                                    p="2"
                                  >
                                    <Check size={14} />
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    color="var(--muted-foreground)"
                                    _hover={{ color: "var(--foreground)" }}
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
                                color="var(--foreground)"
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
                              bg="var(--background)"
                              border="1px"
                              borderColor="var(--border)"
                              color="var(--foreground)"
                              _hover={{ bg: "var(--muted)" }}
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
                    <Box borderTop="1px" borderColor="var(--border)" pt="8">
                      <Text fontSize="lg" fontWeight="medium" color="var(--foreground)" mb="4">
                        Available Products
                      </Text>
                      <Box
                        bg="var(--card)"
                        rounded="lg"
                        border="1px"
                        borderColor="var(--border)"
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
                              borderColor="var(--border)"
                              _hover={{ bg: "var(--muted)" }}
                              transition="all 0.2s"
                              cursor="default"
                            >
                              <Flex align="center" gap="4">
                                <Box 
                                  color="var(--muted-foreground)" 
                                  p="2"
                                  rounded="md"
                                  bg="var(--muted)"
                                  _hover={{ bg: "var(--accent)", color: "var(--accent-foreground)" }}
                                  transition="background 0.2s"
                                >
                                  {getProductIcon(product.id)}
                                </Box>
                                <Text 
                                  fontSize="sm" 
                                  fontWeight="medium" 
                                  color="var(--foreground)"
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
            <Box bg="var(--card)" rounded="lg" p="6" shadow="sm" border="1px" borderColor="var(--border)">
              <Box mb="4">
                <Text fontSize="lg" fontWeight="semibold" color="var(--foreground)">
                  Notification Contacts
                </Text>
                <Text mt="1" fontSize="sm" color="var(--muted-foreground)">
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
                    borderColor="var(--border)"
                    _last={{ borderBottom: "none" }}
                  >
                    <Box>
                      <Text fontWeight="medium" color="var(--foreground)">
                        {contact.name}
                      </Text>
                      <Text fontSize="sm" color="var(--muted-foreground)">
                        {contact.email}
                      </Text>
                    </Box>
                    <Box
                      bg="var(--muted)"
                      px="3"
                      py="1"
                      rounded="full"
                      fontSize="xs"
                      fontWeight="medium"
                      color="var(--muted-foreground)"
                    >
                      {contact.role}
                    </Box>
                  </Flex>
                ))}
              </Box>
            </Box>
          )}

          {activeTab === "config" && (
            <Box bg="var(--card)" rounded="lg" p="6" shadow="sm" border="1px" borderColor="var(--border)">
              <Flex justify="space-between" align="center" mb="4">
                <Box>
                  <Text fontSize="lg" fontWeight="semibold" color="var(--foreground)">
                    Deployment Configuration
                  </Text>
                  <Text mt="1" fontSize="sm" color="var(--muted-foreground)">
                    Core variables for this client's deployment.
                  </Text>
                </Box>
                {!isEditingConfig && (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={handleEditConfig}
                    color="var(--accent-foreground)"
                    _hover={{ color: "var(--foreground)", bg: "var(--accent)" }}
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
                      bg="var(--primary)"
                      color="var(--primary-foreground)"
                      _hover={{ bg: "var(--primary)", opacity: 0.8 }}
                      onClick={handleSaveConfig}
                    >
                      <Check size={14} />
                      Save
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      color="var(--muted-foreground)"
                      _hover={{ color: "var(--foreground)" }}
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
                  borderColor="var(--border)"
                >
                  <Text fontSize="sm" fontWeight="medium" color="var(--muted-foreground)">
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
                      bg="var(--background)"
                      borderColor="var(--border)"
                      color="var(--foreground)"
                    />
                  ) : (
                    <Text fontSize="sm" color="var(--foreground)" fontFamily="mono">
                      {client.config.tenantName}
                    </Text>
                  )}
                </Flex>

                <Flex
                  justify="space-between"
                  align="center"
                  py="3"
                  borderBottom="1px"
                  borderColor="var(--border)"
                >
                  <Text fontSize="sm" fontWeight="medium" color="var(--muted-foreground)">
                    Deployments Active
                  </Text>
                  {isEditingConfig ? (
                    <Button
                      size="sm"
                      bg={tempConfig.isActive ? "var(--primary)" : "var(--destructive)"}
                      color={tempConfig.isActive ? "var(--primary-foreground)" : "var(--destructive-foreground)"}
                      variant="solid"
                      _hover={{ opacity: 0.8 }}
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
                      bg={client.config.isActive ? "var(--primary)" : "var(--destructive)"}
                      color={client.config.isActive ? "var(--primary-foreground)" : "var(--destructive-foreground)"}
                    >
                      {client.config.isActive ? "Yes" : "No"}
                    </Box>
                  )}
                </Flex>

                <Box py="3">
                  <Text
                    fontSize="sm"
                    fontWeight="medium"
                    color="var(--muted-foreground)"
                    mb="2"
                  >
                    Deployment Sites (App Catalogs)
                  </Text>
                  <Box
                    bg="var(--muted)"
                    p="3"
                    rounded="md"
                    fontSize="xs"
                    fontFamily="mono"
                    color="var(--foreground)"
                    border="1px"
                    borderColor="var(--border)"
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
