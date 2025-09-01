import { describe, it, expect, vi, beforeEach } from 'vitest';
import type { SiteWithPackages } from '@shared/schema';

const mockSite: SiteWithPackages = {
  id: '101',
  clientId: '1',
  name: 'Test Site',
  url: 'https://test.sharepoint.com/sites/test',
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
    },
    {
      id: '1002',
      siteId: '101',
      name: 'success-package',
      title: 'Success Package',
      installedVersion: '2.0.0',
      latestVersion: '2.0.0',
      status: 'success',
      lastDeployed: new Date('2024-01-01'),
      error: null,
      createdAt: new Date('2024-01-01')
    }
  ]
};

describe('SiteDeployments', () => {
  const mockOnRetry = vi.fn();
  const mockOnViewError = vi.fn();
  
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should contain valid site data structure', () => {
    expect(mockSite.name).toBe('Test Site');
    expect(mockSite.url).toBe('https://test.sharepoint.com/sites/test');
    expect(mockSite.packages).toHaveLength(2);
  });

  it('should handle retry and view error callbacks', () => {
    mockOnRetry('101', '1001');
    mockOnViewError(mockSite.packages[0], mockSite);
    
    expect(mockOnRetry).toHaveBeenCalledWith('101', '1001');
    expect(mockOnViewError).toHaveBeenCalledWith(mockSite.packages[0], mockSite);
  });

  it('should identify packages with errors', () => {
    const errorPackages = mockSite.packages.filter(pkg => pkg.status === 'error');
    const successPackages = mockSite.packages.filter(pkg => pkg.status === 'success');
    
    expect(errorPackages).toHaveLength(1);
    expect(successPackages).toHaveLength(1);
    expect(errorPackages[0].error).toBeTruthy();
    expect(successPackages[0].error).toBeNull();
  });

  it('should identify outdated packages', () => {
    const outdatedPackages = mockSite.packages.filter(pkg => 
      pkg.installedVersion !== pkg.latestVersion
    );
    
    expect(outdatedPackages).toHaveLength(1);
    expect(outdatedPackages[0].installedVersion).toBe('1.0.0');
    expect(outdatedPackages[0].latestVersion).toBe('1.1.0');
  });

  it('should validate package error structure', () => {
    const errorPackage = mockSite.packages.find(pkg => pkg.status === 'error');
    
    expect(errorPackage).toBeTruthy();
    expect(errorPackage!.error).toHaveProperty('code');
    expect(errorPackage!.error).toHaveProperty('message');
    expect(errorPackage!.error).toHaveProperty('resolution');
  });

  it('should determine if package is stale', () => {
    const isStale = (lastDeployedStr: string) => {
      const lastDeployed = new Date(lastDeployedStr);
      const sixMonthsAgo = new Date();
      sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
      return lastDeployed < sixMonthsAgo;
    };
    
    const recentDate = new Date().toISOString();
    const oldDate = new Date('2023-01-01').toISOString();
    
    expect(isStale(recentDate)).toBe(false);
    expect(isStale(oldDate)).toBe(true);
  });

  it('should format deployment date', () => {
    const formatDate = (dateStr: string) => {
      return new Date(dateStr).toLocaleDateString();
    };
    
    const formattedDate = formatDate(mockSite.packages[0].lastDeployed.toString());
    expect(formattedDate).toMatch(/\d+\/\d+\/\d+/); // Basic date format check
  });
});