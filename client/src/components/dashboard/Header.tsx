import { Box, Flex, Text, Button, Image } from "@chakra-ui/react";
import { Bell, Users, PackageCheck } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useHeaderLogic } from "../../hooks/useHeaderLogic";

interface HeaderProps {
  appTitle?: string;
  logoSrc?: string;
  logoAlt?: string;
}

// NotificationBadge component extracted and moved outside
const NotificationBadge = ({ count, onClick }: { count: number; onClick?: () => void }) => (
  <Button
    rounded="full"
    bg="var(--muted)"
    color="var(--muted-foreground)"
    p="2"
    minW="auto"
    h="auto"
    position="relative"
    _hover={{ bg: "var(--accent)", color: "var(--accent-foreground)" }}
    onClick={onClick}
    aria-label={`Notifications ${count > 0 ? `(${count})` : ''}`}
  >
    <Bell size={24} />
    {count > 0 && (
      <Box
        position="absolute"
        top="-1"
        right="-1"
        bg="var(--destructive)"
        color="var(--destructive-foreground)"
        rounded="full"
        fontSize="xs"
        fontWeight="bold"
        minW="5"
        h="5"
        display="flex"
        alignItems="center"
        justifyContent="center"
      >
        {count > 99 ? '99+' : count}
      </Box>
    )}
  </Button>
);

// UserProfile component extracted and moved outside
const UserProfile = ({ user, onProfileClick }: { user: { name: string; avatar?: string; initials: string }; onProfileClick?: () => void }) => (
  <Flex 
    align="center" 
    gap="2" 
    cursor="pointer" 
    p="1" 
    rounded="md" 
    _hover={{ bg: "var(--muted)" }}
    onClick={onProfileClick}
  >
    <Image 
      alt={`${user.name} avatar`}
      src={user.avatar || `https://placehold.co/32x32/f9c34e/141817?text=${encodeURIComponent(user.initials)}`}
      w="8" 
      h="8" 
      rounded="full" 
      objectFit="cover"
    />
    <Text fontSize="sm" fontWeight="medium" color="var(--foreground)">
      {user.name}
    </Text>
  </Flex>
);

export const Header = ({ 
  appTitle = "Deployment Center",
  logoSrc = "https://www.mozzaik365.com/wp-content/uploads/2023/08/logo-mozzaik365.svg",
  logoAlt = "Mozzaik365 Logo"
}: HeaderProps = {}) => {
  const { currentUser, notificationCount } = useHeaderLogic();
  const [location] = useLocation();

  const handleNotificationClick = () => {
    // In a real app, this would open notifications panel
    console.log('Opening notifications...');
  };

  const handleProfileClick = () => {
    // In a real app, this would open user profile menu
    console.log('Opening user profile...');
  };

  const isActive = (path: string) => location === path;

  return (
    <Box as="header" bg="var(--background)" shadow="sm" borderBottom="1px" borderColor="var(--border)" position="sticky" top="0" zIndex="10">
      <Box maxW="screen.2xl" mx="auto" px={{ base: 4, sm: 6, lg: 8 }}>
        <Flex h="16" align="center" justify="space-between">
          <Flex align="center" gap="8">
            <Flex align="center" gap="4">
              <Image 
                src={logoSrc}
                alt={logoAlt}
                h="8"
              />
              <Text fontSize="xl" fontWeight="semibold" color="var(--foreground)">
                {appTitle}
              </Text>
            </Flex>
            
            {/* Navigation Links */}
            <Flex gap="2" as="nav" display={{ base: 'none', md: 'flex' }}>
              <Link href="/">
                <Flex
                  align="center"
                  gap="2"
                  px="3"
                  py="2"
                  fontSize="sm"
                  fontWeight="medium"
                  rounded="md"
                  cursor="pointer"
                  color={isActive('/') ? 'var(--primary-foreground)' : 'var(--muted-foreground)'}
                  bg={isActive('/') ? 'var(--primary)' : 'transparent'}
                  _hover={{ bg: isActive('/') ? 'var(--primary)' : 'var(--muted)' }}
                  transition="all 0.2s"
                >
                  <Users size={16} />
                  <Text>Client Dashboard</Text>
                </Flex>
              </Link>
              <Link href="/release-status">
                <Flex
                  align="center"
                  gap="2"
                  px="3"
                  py="2"
                  fontSize="sm"
                  fontWeight="medium"
                  rounded="md"
                  cursor="pointer"
                  color={isActive('/release-status') ? 'var(--primary-foreground)' : 'var(--muted-foreground)'}
                  bg={isActive('/release-status') ? 'var(--primary)' : 'transparent'}
                  _hover={{ bg: isActive('/release-status') ? 'var(--primary)' : 'var(--muted)' }}
                  transition="all 0.2s"
                >
                  <PackageCheck size={16} />
                  <Text>Release Status</Text>
                </Flex>
              </Link>
            </Flex>
          </Flex>
          
          <Flex align="center" gap="4">
            <NotificationBadge 
              count={notificationCount} 
              onClick={handleNotificationClick}
            />
            <UserProfile 
              user={currentUser} 
              onProfileClick={handleProfileClick}
            />
          </Flex>
        </Flex>
      </Box>
    </Box>
  );
};
