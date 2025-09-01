import { Box, Text } from "@chakra-ui/react";
import { CheckCircle, XCircle, Clock, RefreshCw, AlertTriangle } from "lucide-react";

import type { OverallStatus } from "../../hooks/useClientDashboardLogic";

interface StatusBadgeProps {
  status: OverallStatus;
}

export const StatusBadge = ({ status }: StatusBadgeProps) => {
  const statusStyles = {
    'error': { 
      text: 'Error', 
      icon: XCircle, 
      bg: 'red.100', 
      textColor: 'red.700' 
    },
    'outdated': { 
      text: 'Outdated', 
      icon: AlertTriangle, 
      bg: 'orange.100', 
      textColor: 'orange.700' 
    },
    'success': { 
      text: 'Success', 
      icon: CheckCircle, 
      bg: 'green.100', 
      textColor: 'green.700' 
    },
    'up-to-date': { 
      text: 'Up-to-date', 
      icon: CheckCircle, 
      bg: 'green.100', 
      textColor: 'green.700' 
    },
    'in-progress': { 
      text: 'In Progress', 
      icon: RefreshCw, 
      bg: 'blue.100', 
      textColor: 'blue.700' 
    },
    'queued': { 
      text: 'Queued', 
      icon: Clock, 
      bg: 'gray.100', 
      textColor: 'gray.700' 
    },
  };

  const currentStatus = statusStyles[status] || statusStyles['queued'];
  const IconComponent = currentStatus.icon;

  return (
    <Box
      display="inline-flex"
      alignItems="center"
      gap="1.5"
      bg={currentStatus.bg}
      color={currentStatus.textColor}
      px="2"
      py="1"
      rounded="full"
      fontSize="xs"
      fontWeight="medium"
    >
      <IconComponent 
        size={12} 
        style={{ 
          animation: status === 'in-progress' ? 'spin 1s linear infinite' : 'none' 
        }} 
      />
      <Text>{currentStatus.text}</Text>
    </Box>
  );
};
