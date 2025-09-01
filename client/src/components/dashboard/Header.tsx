import { Box, Flex, Text, Button, Image } from "@chakra-ui/react";
import { Bell } from "lucide-react";

export const Header = () => (
  <Box as="header" bg="white" shadow="sm">
    <Box maxW="screen.2xl" mx="auto" px={{ base: 4, sm: 6, lg: 8 }}>
      <Flex h="16" align="center" justify="space-between">
        <Flex align="center" gap="4">
          <Image 
            src="https://www.mozzaik365.com/wp-content/uploads/2023/08/logo-mozzaik365.svg" 
            alt="Mozzaik365 Logo" 
            h="8" 
          />
          <Text fontSize="xl" fontWeight="semibold" color="gray.700">
            Deployment Center
          </Text>
        </Flex>
        <Flex align="center" gap="4">
          <Button
            rounded="full"
            bg="gray.100"
            color="gray.600"
            p="2"
            minW="auto"
            h="auto"
            _hover={{ bg: "gray.200", color: "gray.700" }}
          >
            <Bell size={24} />
          </Button>
          <Flex align="center" gap="2">
            <Image 
              alt="User" 
              src="https://placehold.co/32x32/9333ea/ffffff?text=XB" 
              w="8" 
              h="8" 
              rounded="full" 
              objectFit="cover" 
            />
            <Text fontSize="sm" fontWeight="medium" color="gray.700">
              Xavier B.
            </Text>
          </Flex>
        </Flex>
      </Flex>
    </Box>
  </Box>
);
