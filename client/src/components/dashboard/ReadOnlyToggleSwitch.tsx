import { Box } from "@chakra-ui/react";

interface ReadOnlyToggleSwitchProps {
  isChecked: boolean;
  testId?: string;
}

export const ReadOnlyToggleSwitch = ({ isChecked, testId }: ReadOnlyToggleSwitchProps) => (
  <Box
    bg={isChecked ? 'indigo.500' : 'gray.300'}
    position="relative"
    w="12"
    h="6"
    rounded="full"
    p="1"
    data-testid={testId}
  >
    <Box
      w="4"
      h="4"
      bg="white"
      rounded="full"
      shadow="md"
      transform={isChecked ? 'translateX(24px)' : 'translateX(0px)'}
      transition="transform 0.2s"
    />
  </Box>
);