import { Box, Flex, Text, Button, Input, Container } from "@chakra-ui/react";
import { ArrowLeft, Search, Edit3, Check, X } from "lucide-react";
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
            <Box bg="white" rounded="lg" p="6" shadow="sm">
              <Flex justify="space-between" align="flex-start" mb="6">
                <Box>
                  <Text fontSize="lg" fontWeight="semibold" color="gray.900">
                    Licensed Products
                  </Text>
                  <Text mt="1" fontSize="sm" color="gray.500">
                    Manage product licenses and view license usage for this
                    client.
                  </Text>
                </Box>
              </Flex>

              {/* License Management Section */}
              <Box
                bg="gray.50"
                p="4"
                rounded="lg"
                border="1px"
                borderColor="gray.200"
                mb="6"
              >
                <Flex justify="space-between" align="center" mb="3">
                  <Text fontSize="md" fontWeight="semibold" color="gray.900">
                    License Management
                  </Text>
                  {!isEditingLicenses && (
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={handleEditLicenses}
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
                </Flex>

                <Flex justify="space-between" align="center">
                  <Text fontSize="sm" color="gray.600">
                    Total Licenses:
                  </Text>
                  {isEditingLicenses ? (
                    <Flex align="center" gap="2">
                      <Input
                        type="number"
                        value={tempLicenseCount}
                        onChange={(e) =>
                          setTempLicenseCount(parseInt(e.target.value) || 0)
                        }
                        min={1}
                        max={1000}
                        size="sm"
                        w="80px"
                      />
                      <Button
                        size="sm"
                        colorScheme="green"
                        onClick={handleSaveLicenses}
                        minW="auto"
                        p="1"
                      >
                        <Check size={14} />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={handleCancelLicenseEdit}
                        minW="auto"
                        p="1"
                      >
                        <X size={14} />
                      </Button>
                    </Flex>
                  ) : (
                    <Box position="relative">
                      <Text
                        fontSize="sm"
                        fontWeight="semibold"
                        color="gray.900"
                        cursor="help"
                        textDecoration="underline"
                        textDecorationStyle="dotted"
                        textUnderlineOffset="2px"
                        title="Last updated: January 15, 2024 by admin@techcorp.com"
                      >
                        {licenseCount}
                      </Text>
                    </Box>
                  )}
                </Flex>
              </Box>

              {/* Products List */}
              <Box>
                <Text fontSize="md" fontWeight="medium" color="gray.900" mb="4">
                  Available Products
                </Text>
                {availableProducts?.map((product) => (
                  <Flex
                    key={product.id}
                    justify="space-between"
                    align="center"
                    py="4"
                    borderBottom="1px"
                    borderColor="gray.200"
                    _last={{ borderBottom: "none" }}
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
