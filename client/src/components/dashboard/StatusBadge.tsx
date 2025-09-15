import { Box, Text } from "@chakra-ui/react";
import { CheckCircle, XCircle, Clock, RefreshCw, AlertTriangle } from "lucide-react";

import type { OverallStatus } from "../../hooks/useClientDashboardLogic";

interface StatusBadgeProps {
  status: OverallStatus;
}

export const StatusBadge = ({ status }: StatusBadgeProps) => {
  const statusStyles: Record<OverallStatus, { text: string; icon: typeof CheckCircle; bg: string; textColor: string }> = {
    'error': { 
      text: 'Error', 
      icon: XCircle, 
      bg: 'var(--destructive)', 
      textColor: 'var(--destructive-foreground)' 
    },
    'outdated': { 
      text: 'Outdated', 
      icon: AlertTriangle, 
      bg: 'var(--primary)', 
      textColor: 'var(--primary-foreground)' 
    },
    'up-to-date': { 
      text: 'Up-to-date', 
      icon: CheckCircle, 
      bg: 'var(--accent)', 
      textColor: 'var(--accent-foreground)' 
    },
    'in-progress': { 
      text: 'In Progress', 
      icon: RefreshCw, 
      bg: 'var(--muted)', 
      textColor: 'var(--muted-foreground)' 
    },
  };

  // Fallback to 'up-to-date' if status is not found
  const currentStatus = statusStyles[status] || statusStyles['up-to-date'];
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
