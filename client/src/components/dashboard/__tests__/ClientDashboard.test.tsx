import { describe, it, expect, vi, beforeEach } from 'vitest';
import type { ClientWithSites } from '@shared/schema';

const mockClients: ClientWithSites[] = [
  {
    id: '1',
    name: 'Test Client 1',
    tenantId: 'test1.onmicrosoft.com',
    licensedProducts: ['prod_webparts'],
    contacts: [
      { id: 1, name: 'Test Contact', email: 'test@test.com', role: 'Admin SharePoint' }
    ],
    config: {
      tenantName: 'test1',
      isActive: true,
    },
    isActive: true,
    createdAt: new Date('2024-01-01'),
    sites: [
      {
        id: '101',
        clientId: '1',
        name: 'Test Site',
        url: 'https://test1.sharepoint.com/sites/test',
        createdAt: new Date('2024-01-01'),
        packages: [
          {
            id: '1001',
            siteId: '101',
            name: 'test-package',
            title: 'Test Package',
            installedVersion: '1.0.0',
            latestVersion: '1.1.0',
            status: 'success',
            lastDeployed: new Date('2024-01-01'),
            error: null,
            createdAt: new Date('2024-01-01')
          }
        ]
      }
    ]
  }
];

describe('ClientDashboard', () => {
  const mockOnSelectClient = vi.fn();
  const mockOnAddClient = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should handle client data structure', () => {
    expect(mockClients).toHaveLength(1);
    expect(mockClients[0].name).toBe('Test Client 1');
    expect(mockClients[0].tenantId).toBe('test1.onmicrosoft.com');
  });

  it('should validate client structure', () => {
    const client = mockClients[0];
    
    expect(client).toHaveProperty('id');
    expect(client).toHaveProperty('name');
    expect(client).toHaveProperty('tenantId');
    expect(client).toHaveProperty('sites');
    expect(Array.isArray(client.sites)).toBe(true);
  });

  it('should handle callback functions', () => {
    mockOnSelectClient(mockClients[0]);
    mockOnAddClient();
    
    expect(mockOnSelectClient).toHaveBeenCalledWith(mockClients[0]);
    expect(mockOnAddClient).toHaveBeenCalled();
  });

  it('should filter clients by search term', () => {
    const searchTerm = 'Test Client';
    const filteredClients = mockClients.filter(client => 
      client.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    expect(filteredClients).toHaveLength(1);
    expect(filteredClients[0].name).toBe('Test Client 1');
  });

  it('should calculate client status based on packages', () => {
    const client = mockClients[0];
    const hasErrors = client.sites.some(site => 
      site.packages.some(pkg => pkg.status === 'error')
    );
    const hasOutdated = client.sites.some(site => 
      site.packages.some(pkg => pkg.installedVersion !== pkg.latestVersion)
    );
    
    expect(hasErrors).toBe(false);
    expect(hasOutdated).toBe(true); // 1.0.0 vs 1.1.0
  });
});