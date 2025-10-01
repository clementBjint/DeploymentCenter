import { Box, Flex, Text } from "@chakra-ui/react";
import { Users, PackageCheck, HeartPulse, LineChart } from "lucide-react";
import { Link, useLocation } from "wouter";

export const Sidebar = () => {
  const [location] = useLocation();

  const isActive = (path: string) => location === path;

  const dashboardItems = [
    { path: '/', label: 'Client Dashboard', icon: Users },
    { path: '/release-status', label: 'Release Status', icon: PackageCheck }
  ];

  const analyticsItems = [
    { path: '/operational-health', label: 'Operational Health', icon: HeartPulse },
    { path: '/business-insights', label: 'Business Insights', icon: LineChart }
  ];

  return (
    <Box
      as="aside"
      w="64"
      bg="white"
      borderRight="1px"
      borderColor="gray.200"
      h="100vh"
      position="sticky"
      top="0"
      display={{ base: 'none', lg: 'block' }}
    >
      <Flex direction="column" h="full">
        {/* Navigation Links */}
        <Box as="nav" p="4" flex="1">
          <Flex direction="column" gap="1">
            {/* Dashboards Section */}
            <Text
              px="4"
              py="2"
              fontSize="xs"
              fontWeight="semibold"
              color="gray.400"
              textTransform="uppercase"
              letterSpacing="wider"
            >
              Dashboards
            </Text>
            {dashboardItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              
              return (
                <Link key={item.path} href={item.path}>
                  <Flex
                    align="center"
                    gap="3"
                    px="4"
                    py="3"
                    fontSize="sm"
                    fontWeight={active ? "semibold" : "medium"}
                    rounded="lg"
                    cursor="pointer"
                    color={active ? 'gray.900' : 'gray.600'}
                    bg={active ? 'yellow.100' : 'transparent'}
                    _hover={{ bg: active ? 'yellow.100' : 'gray.100' }}
                    transition="all 0.2s"
                    borderLeft={active ? "3px solid" : "3px solid transparent"}
                    borderColor={active ? 'yellow.500' : 'transparent'}
                  >
                    <Icon size={20} />
                    <Text>{item.label}</Text>
                  </Flex>
                </Link>
              );
            })}

            {/* Analytics Section */}
            <Text
              px="4"
              pt="4"
              pb="2"
              fontSize="xs"
              fontWeight="semibold"
              color="gray.400"
              textTransform="uppercase"
              letterSpacing="wider"
            >
              Analytics
            </Text>
            {analyticsItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              
              return (
                <Link key={item.path} href={item.path}>
                  <Flex
                    align="center"
                    gap="3"
                    px="4"
                    py="3"
                    fontSize="sm"
                    fontWeight={active ? "semibold" : "medium"}
                    rounded="lg"
                    cursor="pointer"
                    color={active ? 'gray.900' : 'gray.600'}
                    bg={active ? 'yellow.100' : 'transparent'}
                    _hover={{ bg: active ? 'yellow.100' : 'gray.100' }}
                    transition="all 0.2s"
                    borderLeft={active ? "3px solid" : "3px solid transparent"}
                    borderColor={active ? 'yellow.500' : 'transparent'}
                  >
                    <Icon size={20} />
                    <Text>{item.label}</Text>
                  </Flex>
                </Link>
              );
            })}
          </Flex>
        </Box>
      </Flex>
    </Box>
  );
};
