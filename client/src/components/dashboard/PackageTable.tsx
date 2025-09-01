import { 
  Box, 
  Table,
  VStack, 
  Text, 
  HStack, 
  IconButton 
} from "@chakra-ui/react";
import { AlertCircle, RefreshCw, Download, Trash2, Info } from "lucide-react";
import { StatusBadge } from "./StatusBadge";
import type { Package, SiteWithPackages, ClientWithSites } from "@shared/schema";

interface PackageTableProps {
  packages: Package[];
  onAction: (action: string, pkg: Package) => void;
}

export const PackageTable = ({ packages, onAction }: PackageTableProps) => (
  <Box overflowX="auto" bg="white" rounded="lg" shadow="sm" border="1px" borderColor="gray.200">
    <Table.Root variant="simple" size="sm">
      <Table.Header bg="gray.50">
        <Table.Row>
          <Table.ColumnHeader>Package</Table.ColumnHeader>
          <Table.ColumnHeader>Version</Table.ColumnHeader>
          <Table.ColumnHeader>Status</Table.ColumnHeader>
          <Table.ColumnHeader>Last Deployed</Table.ColumnHeader>
          <Table.ColumnHeader width="150px">Actions</Table.ColumnHeader>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {packages.map((pkg) => (
          <Table.Row key={pkg.id} _hover={{ bg: 'gray.50' }} data-testid={`row-package-${pkg.id}`}>
            <Table.Cell>
              <VStack align="start" gap="1">
                <Text fontWeight="medium" data-testid={`text-package-title-${pkg.id}`}>{pkg.title}</Text>
                <Text fontSize="xs" color="gray.500" data-testid={`text-package-name-${pkg.id}`}>{pkg.name}</Text>
              </VStack>
            </Table.Cell>
            <Table.Cell>
              <VStack align="start" gap="1">
                <Text fontSize="sm" data-testid={`text-installed-version-${pkg.id}`}>v{pkg.installedVersion}</Text>
                {pkg.installedVersion !== pkg.latestVersion && (
                  <Text fontSize="xs" color="blue.500" data-testid={`text-latest-version-${pkg.id}`}>
                    Latest: v{pkg.latestVersion}
                  </Text>
                )}
              </VStack>
            </Table.Cell>
            <Table.Cell>
              <StatusBadge status={pkg.status} />
            </Table.Cell>
            <Table.Cell>
              <Text fontSize="sm" color="gray.600" data-testid={`text-last-deployed-${pkg.id}`}>
                {pkg.lastDeployed.toLocaleDateString()}
              </Text>
            </Table.Cell>
            <Table.Cell>
              <HStack gap="1">
                {pkg.status === 'error' && (
                  <IconButton
                    size="xs"
                    variant="ghost"
                    colorScheme="red"
                    aria-label="View error"
                    data-testid={`button-view-error-${pkg.id}`}
                    onClick={() => onAction('viewError', pkg)}
                  >
                    <AlertCircle size={14} />
                  </IconButton>
                )}
                {pkg.installedVersion !== pkg.latestVersion && (
                  <IconButton
                    size="xs"
                    variant="ghost"
                    colorScheme="blue"
                    aria-label="Update package"
                    data-testid={`button-update-${pkg.id}`}
                    onClick={() => onAction('update', pkg)}
                  >
                    <RefreshCw size={14} />
                  </IconButton>
                )}
                <IconButton
                  size="xs"
                  variant="ghost"
                  colorScheme="gray"
                  aria-label="Package details"
                  data-testid={`button-details-${pkg.id}`}
                  onClick={() => onAction('details', pkg)}
                >
                  <Info size={14} />
                </IconButton>
                <IconButton
                  size="xs"
                  variant="ghost"
                  colorScheme="gray"
                  aria-label="Download package"
                  data-testid={`button-download-${pkg.id}`}
                  onClick={() => onAction('download', pkg)}
                >
                  <Download size={14} />
                </IconButton>
                <IconButton
                  size="xs"
                  variant="ghost"
                  colorScheme="red"
                  aria-label="Remove package"
                  data-testid={`button-remove-${pkg.id}`}
                  onClick={() => onAction('remove', pkg)}
                >
                  <Trash2 size={14} />
                </IconButton>
              </HStack>
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  </Box>
);
