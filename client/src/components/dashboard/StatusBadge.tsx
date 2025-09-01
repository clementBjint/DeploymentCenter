import { Badge, HStack, Spinner } from "@chakra-ui/react";
import { CheckCircle, XCircle, Clock, AlertTriangle, RefreshCw } from "lucide-react";

interface StatusBadgeProps {
  status: string;
}

export const StatusBadge = ({ status }: StatusBadgeProps) => {
  const getStatusProps = (status: string) => {
    switch (status) {
      case 'success':
        return { 
          colorScheme: 'green', 
          children: 'Success',
          icon: <CheckCircle size={12} />
        };
      case 'error':
        return { 
          colorScheme: 'red', 
          children: 'Error',
          icon: <XCircle size={12} />
        };
      case 'in-progress':
        return { 
          colorScheme: 'blue', 
          children: 'In Progress',
          icon: <Spinner size="xs" />
        };
      case 'queued':
        return { 
          colorScheme: 'orange', 
          children: 'Queued',
          icon: <Clock size={12} />
        };
      case 'outdated':
        return { 
          colorScheme: 'yellow', 
          children: 'Outdated',
          icon: <AlertTriangle size={12} />
        };
      default:
        return { 
          colorScheme: 'gray', 
          children: 'Unknown',
          icon: null
        };
    }
  };

  const { colorScheme, children, icon } = getStatusProps(status);

  return (
    <Badge 
      variant="subtle" 
      colorScheme={colorScheme}
      display="flex"
      alignItems="center"
      gap="1"
      data-testid={`status-${status}`}
    >
      {icon}
      {children}
    </Badge>
  );
};
