import { Box, Flex, Text, Button, Image } from "@chakra-ui/react";
import { Bell } from "lucide-react";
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

  const handleNotificationClick = () => {
    // In a real app, this would open notifications panel
    console.log('Opening notifications...');
  };

  const handleProfileClick = () => {
    // In a real app, this would open user profile menu
    console.log('Opening user profile...');
  };

  return (
    <Box as="header" bg="var(--background)" shadow="sm" borderBottom="1px" borderColor="var(--border)" position="sticky" top="0" zIndex="10">
      <Box maxW="full" mx="auto" px={{ base: 4, sm: 6, lg: 8 }}>
        <Flex h="16" align="center" justify="space-between">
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
