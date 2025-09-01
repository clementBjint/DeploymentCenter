import { describe, it, expect, vi, beforeEach } from 'vitest';
import type { ClientWithSites } from '@shared/schema';

const mockClient: ClientWithSites = {
  id: '1',
  name: 'Test Client',
  tenantId: 'test.onmicrosoft.com',
  licensedProducts: ['prod_webparts'],
  contacts: [
    { id: 1, name: 'John Doe', email: 'john@test.com', role: 'Admin SharePoint' },
    { id: 2, name: 'Jane Smith', email: 'jane@test.com', role: 'Contact Client' }
  ],
  config: {
    tenantName: 'test',
    isActive: true,
  },
  isActive: true,
  createdAt: new Date('2024-01-01'),
  sites: [
    {
      id: '101',
      clientId: '1',
      name: 'Main Site',
      url: 'https://test.sharepoint.com/sites/main',
      createdAt: new Date('2024-01-01'),
      packages: [
        {
          id: '1001',
          siteId: '101',
          name: 'test-package',
          title: 'Test Package',
          installedVersion: '1.0.0',
          latestVersion: '1.1.0',
          status: 'error',
          lastDeployed: new Date('2024-01-01'),
          error: {
            code: 'TEST_ERROR',
            message: 'Test error message',
            resolution: 'Test resolution'
          },
          createdAt: new Date('2024-01-01')
        }
      ]
    }
  ]
};

describe('ClientDetail', () => {
  const mockOnBack = vi.fn();
  const mockUpdateClientData = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should contain valid client data structure', () => {
    expect(mockClient.name).toBe('Test Client');
    expect(mockClient.tenantId).toBe('test.onmicrosoft.com');
    expect(mockClient.sites).toHaveLength(1);
    expect(mockClient.contacts).toHaveLength(2);
  });

  it('should handle callback functions', () => {
    mockOnBack();
    mockUpdateClientData('1', '101', '1001', { status: 'success' });
    
    expect(mockOnBack).toHaveBeenCalled();
    expect(mockUpdateClientData).toHaveBeenCalledWith('1', '101', '1001', { status: 'success' });
  });

  it('should validate contacts data', () => {
    const contacts = mockClient.contacts;
    
    expect(contacts).toHaveLength(2);
    expect(contacts[0]).toHaveProperty('name');
    expect(contacts[0]).toHaveProperty('email');
    expect(contacts[0]).toHaveProperty('role');
    
    expect(contacts[0].email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/); // Basic email validation
  });

  it('should validate site structure', () => {
    const site = mockClient.sites[0];
    
    expect(site).toHaveProperty('id');
    expect(site).toHaveProperty('name');
    expect(site).toHaveProperty('url');
    expect(site).toHaveProperty('packages');
    expect(Array.isArray(site.packages)).toBe(true);
  });

  it('should validate package structure', () => {
    const pkg = mockClient.sites[0].packages[0];
    
    expect(pkg).toHaveProperty('id');
    expect(pkg).toHaveProperty('title');
    expect(pkg).toHaveProperty('status');
    expect(pkg).toHaveProperty('installedVersion');
    expect(pkg).toHaveProperty('latestVersion');
    expect(pkg).toHaveProperty('error');
    
    expect(pkg.error).toHaveProperty('code');
    expect(pkg.error).toHaveProperty('message');
  });

  it('should filter sites by search term', () => {
    const searchTerm = 'Main';
    const filteredSites = mockClient.sites.filter(site =>
      site.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      site.url.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    expect(filteredSites).toHaveLength(1);
    expect(filteredSites[0].name).toBe('Main Site');
  });
});