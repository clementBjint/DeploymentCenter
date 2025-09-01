import {
  Button,
  VStack,
  Input,
  Select,
  Checkbox,
  Text,
  Box,
  Portal,
  Flex
} from "@chakra-ui/react";
// Simple field wrapper component
const Field = ({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) => (
  <Box>
    <Text fontSize="sm" fontWeight="medium" mb="1">
      {label}
      {required && <Text as="span" color="red.500" ml="1">*</Text>}
    </Text>
    {children}
  </Box>
);
import { useState } from "react";
import { ReactNode } from "react";
import { allProducts, contactRoles } from "../../data/mockData";

interface AddClientFormData {
  name: string;
  tenantId: string;
  licensedProducts: string[];
  contacts: Array<{ name: string; email: string; role: string; }>;
}

interface AddClientModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: AddClientFormData) => void;
}

export const AddClientModal = ({ isOpen, onClose, onSubmit }: AddClientModalProps) => {
  const [formData, setFormData] = useState<AddClientFormData>({
    name: '',
    tenantId: '',
    licensedProducts: [],
    contacts: [{ name: '', email: '', role: 'Admin SharePoint' }]
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
    setFormData({
      name: '',
      tenantId: '',
      licensedProducts: [],
      contacts: [{ name: '', email: '', role: 'Admin SharePoint' }]
    });
  };

  const handleProductToggle = (productId: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        licensedProducts: [...prev.licensedProducts, productId]
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        licensedProducts: prev.licensedProducts.filter(id => id !== productId)
      }));
    }
  };

  if (!isOpen) return null;

  return (
    <Portal>
      <Box
        position="fixed"
        inset="0"
        bg="blackAlpha.600"
        zIndex="modal"
        onClick={onClose}
        data-testid="modal-add-client"
      >
        <Flex align="center" justify="center" minH="100vh" p="4">
          <Box
            bg="white"
            rounded="lg"
            shadow="xl"
            maxW="xl"
            w="full"
            maxH="90vh"
            overflowY="auto"
            onClick={(e) => e.stopPropagation()}
          >
            <form onSubmit={handleSubmit}>
              {/* Header */}
              <Flex align="center" justify="space-between" p="6" borderBottom="1px" borderColor="gray.200">
                <Text fontSize="lg" fontWeight="semibold">Add New Client</Text>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onClose}
                  data-testid="button-close-add-client"
                >
                  ✕
                </Button>
              </Flex>
              
              {/* Body */}
              <Box p="6">
                <VStack gap="4" align="stretch">
                  <Field label="Client Name" required>
                    <Input
                      placeholder="Enter client name"
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      data-testid="input-client-name"
                    />
                  </Field>
                  
                  <Field label="Tenant ID" required>
                    <Input
                      placeholder="example.onmicrosoft.com"
                      value={formData.tenantId}
                      onChange={(e) => setFormData(prev => ({ ...prev, tenantId: e.target.value }))}
                      data-testid="input-tenant-id"
                    />
                  </Field>

                  <Field label="Licensed Products">
                    <VStack align="stretch" gap="2">
                      {allProducts.map((product) => (
                        <Checkbox
                          key={product.id}
                          isChecked={formData.licensedProducts.includes(product.id)}
                          onChange={(e) => handleProductToggle(product.id, e.target.checked)}
                          data-testid={`checkbox-product-${product.id}`}
                        >
                          <VStack align="start" gap="0">
                            <Text fontSize="sm" fontWeight="medium">{product.name}</Text>
                            <Text fontSize="xs" color="gray.500">{product.description}</Text>
                          </VStack>
                        </Checkbox>
                      ))}
                    </VStack>
                  </Field>

                  <Field label="Primary Contact">
                    <VStack gap="3">
                      <Input
                        placeholder="Contact name"
                        value={formData.contacts[0].name}
                        onChange={(e) => setFormData(prev => ({
                          ...prev,
                          contacts: [{ ...prev.contacts[0], name: e.target.value }]
                        }))}
                        data-testid="input-contact-name"
                      />
                      <Input
                        type="email"
                        placeholder="Contact email"
                        value={formData.contacts[0].email}
                        onChange={(e) => setFormData(prev => ({
                          ...prev,
                          contacts: [{ ...prev.contacts[0], email: e.target.value }]
                        }))}
                        data-testid="input-contact-email"
                      />
                      <Select
                        value={formData.contacts[0].role}
                        onChange={(e) => setFormData(prev => ({
                          ...prev,
                          contacts: [{ ...prev.contacts[0], role: e.target.value }]
                        }))}
                        data-testid="select-contact-role"
                      >
                        {contactRoles.map(role => (
                          <option key={role} value={role}>{role}</option>
                        ))}
                      </Select>
                    </VStack>
                  </Field>
                </VStack>
              </Box>
              
              {/* Footer */}
              <Flex justify="end" gap="3" p="6" borderTop="1px" borderColor="gray.200">
                <Button onClick={onClose} data-testid="button-cancel-add-client">
                  Cancel
                </Button>
                <Button type="submit" colorScheme="blue" data-testid="button-submit-add-client">
                  Add Client
                </Button>
              </Flex>
            </form>
          </Box>
        </Flex>
      </Box>
    </Portal>
  );
};
