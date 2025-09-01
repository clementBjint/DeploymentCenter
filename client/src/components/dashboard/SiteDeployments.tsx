import { useState } from 'react';
import { 
  Box, 
  Flex, 
  Text, 
  Button
} from "@chakra-ui/react";
import { Server, ChevronDown, RotateCcw, Info, Download, Trash2, AlertTriangle } from "lucide-react";
import { StatusBadge } from "./StatusBadge";
import type { SiteWithPackages, Package } from "@shared/schema";

interface SiteDeploymentsProps {
  site: SiteWithPackages;
  onRetry: (siteId: string, packageId: string) => void;
  onViewError: (pkg: Package, site: SiteWithPackages) => void;
  processingPackage: {siteId: string, packageId: string} | null;
}

export const SiteDeployments = ({ site, onRetry, onViewError, processingPackage }: SiteDeploymentsProps) => {
  const [isOpen, setIsOpen] = useState(true);

  const getSiteStatus = (packages: Package[]) => {
    if (packages.some(p => p.status === 'error')) return 'error';
    return 'up-to-date';
  };

  const isStale = (dateString: string) => {
    const date = new Date(dateString);
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
    return date < sixMonthsAgo;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toISOString().split('T')[0];
  };

  return (
    <Box overflow="hidden" rounded="lg" border="1px" borderColor="gray.200">
      <Button
        onClick={() => setIsOpen(!isOpen)}
        w="full"
        justifyContent="space-between"
        bg="gray.50"
        _hover={{ bg: "gray.100" }}
        px="4"
        py="3"
        rounded="0"
        roundedTop="lg"
        variant="ghost"
      >
        <Flex align="center" gap="3">
          <Server size={20} color="#6B7280" />
          <Text fontSize="sm" fontWeight="medium" color="gray.700">
            {site.name}
          </Text>
          <Text fontSize="xs" color="gray.400">
            {site.url}
          </Text>
        </Flex>
        
        <Flex align="center" gap="4">
          <StatusBadge status={getSiteStatus(site.packages) as any} />
          <ChevronDown 
            size={20} 
            style={{
              transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.2s'
            }}
          />
        </Flex>
      </Button>
      
      {isOpen && (
        <Box borderTop="1px" borderColor="gray.200" overflowX="auto">
          <Box as="table" w="full">
            <Box as="thead" bg="gray.50">
              <Box as="tr">
                <Box as="th" px="6" py="3" textAlign="left" fontSize="xs" fontWeight="medium" textTransform="uppercase" letterSpacing="wider" color="gray.500">
                  Status
                </Box>
                <Box as="th" px="6" py="3" textAlign="left" fontSize="xs" fontWeight="medium" textTransform="uppercase" letterSpacing="wider" color="gray.500">
                  Package
                </Box>
                <Box as="th" px="6" py="3" textAlign="left" fontSize="xs" fontWeight="medium" textTransform="uppercase" letterSpacing="wider" color="gray.500">
                  Installed Version
                </Box>
                <Box as="th" px="6" py="3" textAlign="left" fontSize="xs" fontWeight="medium" textTransform="uppercase" letterSpacing="wider" color="gray.500">
                  Latest Version
                </Box>
                <Box as="th" px="6" py="3" textAlign="left" fontSize="xs" fontWeight="medium" textTransform="uppercase" letterSpacing="wider" color="gray.500">
                  Last Deployed
                </Box>
                <Box as="th" px="6" py="3" textAlign="left" fontSize="xs" fontWeight="medium" textTransform="uppercase" letterSpacing="wider" color="gray.500">
                  Actions
                </Box>
              </Box>
            </Box>
            <Box as="tbody" bg="white">
              {site.packages.map(pkg => {
                const isProcessing = processingPackage?.siteId === site.id && processingPackage?.packageId === pkg.id;
                const currentStatus = isProcessing ? 'in-progress' : pkg.status;

                return (
                  <Box as="tr" key={pkg.id}>
                    <Box as="td" whiteSpace="nowrap" px="6" py="4">
                      <StatusBadge status={currentStatus as any} />
                    </Box>
                    <Box as="td" whiteSpace="nowrap" px="6" py="4">
                      <Text fontSize="sm" fontWeight="medium" color="gray.900">
                        {pkg.title}
                      </Text>
                    </Box>
                    <Box as="td" whiteSpace="nowrap" px="6" py="4">
                      <Text fontSize="sm" color="gray.500">
                        {pkg.installedVersion}
                      </Text>
                    </Box>
                    <Box as="td" whiteSpace="nowrap" px="6" py="4">
                      <Text fontSize="sm" color="gray.500">
                        {pkg.latestVersion}
                      </Text>
                    </Box>
                    <Box as="td" whiteSpace="nowrap" px="6" py="4">
                      <Flex align="center" gap="2">
                        <Text fontSize="sm" color="gray.500">
                          {formatDate(pkg.lastDeployed.toString())}
                        </Text>
                        {isStale(pkg.lastDeployed.toString()) && (
                          <Box as="span" title="This package has not been deployed in over 6 months.">
                            <AlertTriangle size={16} color="#F59E0B" />
                          </Box>
                        )}
                      </Flex>
                    </Box>
                    <Box as="td" whiteSpace="nowrap" px="6" py="4">
                      <Flex align="center" gap="3">
                        {currentStatus === 'error' && (
                          <>
                            <Button
                              variant="ghost"
                              size="xs"
                              onClick={() => onRetry(site.id, pkg.id)}
                              loading={isProcessing}
                              color="indigo.600"
                              _hover={{ color: "indigo.900" }}
                              display="flex"
                              alignItems="center"
                              gap="1"
                            >
                              <RotateCcw size={14} />
                              Retry
                            </Button>
                            <Button
                              variant="ghost"
                              size="xs"
                              onClick={() => onViewError(pkg, site)}
                              color="gray.500"
                              _hover={{ color: "gray.700" }}
                              display="flex"
                              alignItems="center"
                              gap="1"
                            >
                              <Info size={14} />
                              Details
                            </Button>
                          </>
                        )}
                        {currentStatus === 'outdated' && (
                          <Button
                            variant="ghost"
                            size="xs"
                            color="indigo.600"
                            _hover={{ color: "indigo.900" }}
                            display="flex"
                            alignItems="center"
                            gap="1"
                          >
                            <RotateCcw size={14} />
                            Update
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="xs"
                          color="gray.500"
                          _hover={{ color: "gray.700" }}
                          display="flex"
                          alignItems="center"
                          gap="1"
                        >
                          <Download size={14} />
                          Download
                        </Button>
                        <Button
                          variant="ghost"
                          size="xs"
                          color="red.600"
                          _hover={{ color: "red.800" }}
                          display="flex"
                          alignItems="center"
                          gap="1"
                        >
                          <Trash2 size={14} />
                          Remove
                        </Button>
                      </Flex>
                    </Box>
                  </Box>
                );
              })}
            </Box>
          </Box>
        </Box>
      )}
    </Box>
  );
};