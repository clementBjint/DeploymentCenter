import { Box, Flex, Text } from "@chakra-ui/react";
import { Users, PackageCheck } from "lucide-react";
import { Link, useLocation } from "wouter";

export const Sidebar = () => {
  const [location] = useLocation();

  const isActive = (path: string) => location === path;

  const navItems = [
    { path: '/', label: 'Client Dashboard', icon: Users },
    { path: '/release-status', label: 'Release Status', icon: PackageCheck }
  ];

  return (
    <Box
      as="aside"
      w="64"
      bg="var(--sidebar)"
      borderRight="1px"
      borderColor="var(--sidebar-border)"
      h="100vh"
      position="sticky"
      top="0"
      display={{ base: 'none', lg: 'block' }}
    >
      <Flex direction="column" h="full">
        {/* Navigation Links */}
        <Box as="nav" p="4" flex="1">
          <Flex direction="column" gap="2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              
              return (
                <Link key={item.path} href={item.path}>
                  <Flex
                    align="center"
                    gap="3"
                    px="3"
                    py="2.5"
                    fontSize="sm"
                    fontWeight="medium"
                    rounded="md"
                    cursor="pointer"
                    color={active ? 'var(--sidebar-primary-foreground)' : 'var(--sidebar-foreground)'}
                    bg={active ? 'var(--sidebar-primary)' : 'transparent'}
                    _hover={{ bg: active ? 'var(--sidebar-primary)' : 'var(--sidebar-accent)' }}
                    transition="all 0.2s"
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
