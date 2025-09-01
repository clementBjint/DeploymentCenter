import {
  Button,
  VStack,
  Box,
  Text,
  Separator,
  Alert,
  Flex,
  Code,
  Portal
} from "@chakra-ui/react";
import { AlertTriangle } from "lucide-react";
import type { PackageError, Package } from "@shared/schema";

interface ErrorModalProps {
  isOpen: boolean;
  onClose: () => void;
  error: PackageError | null;
  packageInfo: Package | null;
}

export const ErrorModal = ({ isOpen, onClose, error, packageInfo }: ErrorModalProps) => {
  if (!isOpen) return null;
  
  return (
    <Portal>
      <Box
        position="fixed"
        inset="0"
        bg="blackAlpha.600"
        zIndex="modal"
        onClick={onClose}
        data-testid="modal-error"
      >
        <Flex align="center" justify="center" minH="100vh" p="4">
          <Box
            bg="white"
            rounded="lg"
            shadow="xl"
            maxW="lg"
            w="full"
            p="6"
            onClick={(e) => e.stopPropagation()}
          >
            <Flex align="center" justify="space-between" mb="4">
              <Flex align="center" gap="2">
                <AlertTriangle size={20} color="red" />
                <Text fontSize="lg" fontWeight="semibold">Package Error Details</Text>
              </Flex>
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                data-testid="button-close-error-modal"
              >
                ✕
              </Button>
            </Flex>
            
            {packageInfo && (
              <VStack gap="4" align="stretch">
                <Box>
                  <Text fontWeight="semibold" mb="2">Package Information</Text>
                  <Text fontSize="sm" data-testid="text-package-title">{packageInfo.title}</Text>
                  <Text fontSize="xs" color="gray.500" data-testid="text-package-name">{packageInfo.name}</Text>
                </Box>
                <Separator />
                {error && (
                  <>
                    <Alert.Root status="error">
                      <AlertTriangle size={16} />
                      <Box>
                        <Text fontWeight="semibold">Error Code: <Code data-testid="text-error-code">{error.code}</Code></Text>
                        <Text data-testid="text-error-message">{error.message}</Text>
                      </Box>
                    </Alert.Root>
                    <Box>
                      <Text fontWeight="semibold" mb="2" color="green.700">Recommended Resolution</Text>
                      <Text fontSize="sm" data-testid="text-error-resolution">{error.resolution}</Text>
                    </Box>
                  </>
                )}
              </VStack>
            )}
            
            <Flex justify="end" mt="6">
              <Button colorScheme="blue" onClick={onClose} data-testid="button-close-error">
                Close
              </Button>
            </Flex>
          </Box>
        </Flex>
      </Box>
    </Portal>
  );
};
