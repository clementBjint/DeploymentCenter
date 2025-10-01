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
      w="56"
      bg="#faf9f7"
      borderRight="1px"
      borderColor="gray.200"
      h="100vh"
      position="sticky"
      top="0"
      display={{ base: 'none', lg: 'block' }}
    >
      <Flex direction="column" h="full">
        {/* Navigation Links */}
        <Box as="nav" p="3" flex="1">
          <Flex direction="column" gap="0.5">
            {/* Dashboards Section */}
            <Text
              px="3"
              py="2"
              fontSize="xs"
              fontWeight="medium"
              color="gray.500"
              textTransform="capitalize"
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
                    gap="2.5"
                    px="3"
                    py="2"
                    fontSize="sm"
                    fontWeight="normal"
                    rounded="md"
                    cursor="pointer"
                    color={active ? 'gray.800' : 'gray.600'}
                    bg={active ? '#f0d99f' : 'transparent'}
                    _hover={{ bg: active ? '#f0d99f' : 'gray.100' }}
                    transition="all 0.15s"
                  >
                    <Icon size={18} strokeWidth={1.5} />
                    <Text flex="1">{item.label}</Text>
                  </Flex>
                </Link>
              );
            })}

            {/* Analytics Section */}
            <Text
              px="3"
              pt="3"
              pb="2"
              fontSize="xs"
              fontWeight="medium"
              color="gray.500"
              textTransform="capitalize"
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
                    gap="2.5"
                    px="3"
                    py="2"
                    fontSize="sm"
                    fontWeight="normal"
                    rounded="md"
                    cursor="pointer"
                    color={active ? 'gray.800' : 'gray.600'}
                    bg={active ? '#f0d99f' : 'transparent'}
                    _hover={{ bg: active ? '#f0d99f' : 'gray.100' }}
                    transition="all 0.15s"
                  >
                    <Icon size={18} strokeWidth={1.5} />
                    <Text flex="1">{item.label}</Text>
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
