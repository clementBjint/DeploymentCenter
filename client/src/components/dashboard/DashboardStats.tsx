import { Box, Heading, HStack, VStack, Text, Flex } from "@chakra-ui/react";
import { useMemo } from "react";
import type { ClientWithSites } from "@shared/schema";

interface DashboardStatsProps {
  clients: ClientWithSites[];
}

export const DashboardStats = ({ clients }: DashboardStatsProps) => {
  const stats = useMemo(() => {
    const totalSites = clients.reduce((acc, client) => acc + client.sites.length, 0);
    const totalPackages = clients.reduce((acc, client) => 
      acc + client.sites.reduce((siteAcc, site) => siteAcc + site.packages.length, 0), 0);
    
    const statusCounts = clients.reduce((acc, client) => {
      client.sites.forEach(site => {
        site.packages.forEach(pkg => {
          acc[pkg.status] = (acc[pkg.status] || 0) + 1;
        });
      });
      return acc;
    }, {} as Record<string, number>);

    return {
      totalClients: clients.length,
      activeClients: clients.filter(c => c.config.isActive).length,
      totalSites,
      totalPackages,
      successfulDeployments: statusCounts.success || 0,
      errorDeployments: statusCounts.error || 0,
      inProgressDeployments: statusCounts['in-progress'] || 0,
      queuedDeployments: statusCounts.queued || 0
    };
  }, [clients]);

  const statCards = [
    { label: 'Total Clients', value: stats.totalClients, color: 'blue' },
    { label: 'Active Clients', value: stats.activeClients, color: 'green' },
    { label: 'Total Sites', value: stats.totalSites, color: 'purple' },
    { label: 'Total Packages', value: stats.totalPackages, color: 'orange' },
  ];

  return (
    <Box mb="8">
      <Heading size="lg" mb="6" data-testid="heading-dashboard-overview">Dashboard Overview</Heading>
      <HStack gap="6" mb="6" wrap="wrap">
        {statCards.map((stat, index) => (
          <Box
            key={index}
            bg="white"
            p="6"
            rounded="lg"
            shadow="sm"
            border="1px"
            borderColor="gray.200"
            minW="200px"
            data-testid={`stat-card-${stat.label.toLowerCase().replace(' ', '-')}`}
          >
            <VStack gap="2">
              <Text fontSize="2xl" fontWeight="bold" color={`${stat.color}.600`}>
                {stat.value}
              </Text>
              <Text fontSize="sm" color="gray.600" textAlign="center">
                {stat.label}
              </Text>
            </VStack>
          </Box>
        ))}
      </HStack>

      <Box bg="white" p="6" rounded="lg" shadow="sm" border="1px" borderColor="gray.200">
        <Heading size="md" mb="4" data-testid="heading-deployment-status">Deployment Status Overview</Heading>
        <HStack gap="6" wrap="wrap">
          <Flex align="center" gap="2">
            <Box w="3" h="3" bg="green.500" rounded="full" />
            <Text fontSize="sm" data-testid="text-successful-deployments">Successful: {stats.successfulDeployments}</Text>
          </Flex>
          <Flex align="center" gap="2">
            <Box w="3" h="3" bg="red.500" rounded="full" />
            <Text fontSize="sm" data-testid="text-error-deployments">Errors: {stats.errorDeployments}</Text>
          </Flex>
          <Flex align="center" gap="2">
            <Box w="3" h="3" bg="blue.500" rounded="full" />
            <Text fontSize="sm" data-testid="text-in-progress-deployments">In Progress: {stats.inProgressDeployments}</Text>
          </Flex>
          <Flex align="center" gap="2">
            <Box w="3" h="3" bg="orange.500" rounded="full" />
            <Text fontSize="sm" data-testid="text-queued-deployments">Queued: {stats.queuedDeployments}</Text>
          </Flex>
        </HStack>
      </Box>
    </Box>
  );
};
