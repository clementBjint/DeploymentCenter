import { Box, Container, Flex, Heading, IconButton, Avatar, Text, HStack } from "@chakra-ui/react";
import { Bell } from "lucide-react";

export const Header = () => (
  <Box bg="white" shadow="sm" position="sticky" top="0" zIndex="sticky">
    <Container maxW="8xl" px={{ base: 4, sm: 6, lg: 8 }}>
      <Flex h="16" align="center" justify="space-between">
        <Flex align="center" gap="4">
          <img 
            src="https://www.mozzaik365.com/wp-content/uploads/2023/08/logo-mozzaik365.svg" 
            alt="Mozzaik365 Logo" 
            style={{ height: '32px' }}
          />
          <Heading size="lg" color="gray.700">Deployment Center</Heading>
        </Flex>
        <Flex align="center" gap="4">
          <IconButton
            variant="ghost"
            colorScheme="gray"
            aria-label="Notifications"
            size="md"
            data-testid="button-notifications"
            _hover={{ bg: 'gray.100' }}
          >
            <Bell size={20} />
          </IconButton>
          <HStack gap="2">
            <Avatar.Root size="sm" name="Xavier B" bg="purple.500" color="white">
              <Avatar.Fallback>XB</Avatar.Fallback>
            </Avatar.Root>
            <Text fontSize="sm" fontWeight="medium" color="gray.700">Xavier B.</Text>
          </HStack>
        </Flex>
      </Flex>
    </Container>
  </Box>
);
