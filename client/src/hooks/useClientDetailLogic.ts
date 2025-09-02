import { useState } from 'react';
import type { ClientWithSites, Package, PackageError, SiteWithPackages } from "@shared/schema";

export type TabKey = 'deployments' | 'products' | 'contacts' | 'config';

export interface SelectedError {
  error: PackageError;
  packageInfo: Package;
  client: ClientWithSites;
  site: SiteWithPackages;
}

export interface ProcessingPackage {
  siteId: string;
  packageId: string;
}

export interface Product {
  id: string;
  name: string;
  licensed: boolean;
}

export const useClientDetailLogic = (client: ClientWithSites) => {
  const [activeTab, setActiveTab] = useState<TabKey>('deployments');
  const [siteSearchTerm, setSiteSearchTerm] = useState('');
  const [selectedError, setSelectedError] = useState<SelectedError | null>(null);
  const [isErrorModalOpen, setIsErrorModalOpen] = useState(false);
  const [processingPackage, setProcessingPackage] = useState<ProcessingPackage | null>(null);
  
  // License management state
  const [licenseCount, setLicenseCount] = useState(50); // Default to 50 licenses
  const [isEditingLicenses, setIsEditingLicenses] = useState(false);
  const [tempLicenseCount, setTempLicenseCount] = useState(licenseCount);
  
  // Configuration editing state
  const [isEditingConfig, setIsEditingConfig] = useState(false);
  const [tempConfig, setTempConfig] = useState({
    tenantName: client.config.tenantName,
    isActive: client.config.isActive
  });

  // Available products - simple list for read-only view
  const availableProducts: Product[] = [
    { id: 'prod_webparts', name: 'WebParts Package', licensed: client.licensedProducts.includes('prod_webparts') },
    { id: 'prod_newsletters', name: 'Newsletter Templates', licensed: client.licensedProducts.includes('prod_newsletters') },
    { id: 'prod_translators', name: 'Translation Tools', licensed: client.licensedProducts.includes('prod_translators') },
    { id: 'prod_analytics', name: 'Advanced Analytics', licensed: client.licensedProducts.includes('prod_analytics') },
    { id: 'prod_workflow', name: 'Workflow Automation', licensed: client.licensedProducts.includes('prod_workflow') },
    { id: 'prod_security', name: 'Security Suite', licensed: client.licensedProducts.includes('prod_security') }
  ];

  const filteredSites = client.sites.filter(site => 
    site.name.toLowerCase().includes(siteSearchTerm.toLowerCase()) ||
    site.url.toLowerCase().includes(siteSearchTerm.toLowerCase())
  );

  const tabs = [
    { key: 'deployments' as const, label: 'Deployments' },
    { key: 'products' as const, label: 'Licensed Products' },
    { key: 'contacts' as const, label: 'Contacts' },
    { key: 'config' as const, label: 'Configuration' },
  ];

  const handleRetry = (siteId: string, packageId: string, updateClientData?: (clientId: string, siteId: string, packageId: string, newPackageData: any) => void) => {
    setProcessingPackage({ siteId, packageId });
    // Simulate API call
    setTimeout(() => {
      if (updateClientData) {
        updateClientData(client.id, siteId, packageId, { 
          status: 'success', 
          installedVersion: '2.6.0' 
        });
      }
      setProcessingPackage(null);
    }, 2000);
  };

  const handleViewError = (pkg: Package, site: SiteWithPackages) => {
    if (pkg.error) {
      setSelectedError({ error: pkg.error, packageInfo: pkg, client, site });
      setIsErrorModalOpen(true);
    }
  };

  const closeErrorModal = () => {
    setIsErrorModalOpen(false);
    setSelectedError(null);
  };

  // License management functions
  const handleEditLicenses = () => {
    setTempLicenseCount(licenseCount);
    setIsEditingLicenses(true);
  };

  const handleSaveLicenses = () => {
    setLicenseCount(tempLicenseCount);
    setIsEditingLicenses(false);
    // In a real app, this would make an API call to update the client's license count
    console.log(`Updated license count for ${client.name} to ${tempLicenseCount}`);
  };

  const handleCancelLicenseEdit = () => {
    setTempLicenseCount(licenseCount);
    setIsEditingLicenses(false);
  };

  // Configuration management functions
  const handleEditConfig = () => {
    setTempConfig({
      tenantName: client.config.tenantName,
      isActive: client.config.isActive
    });
    setIsEditingConfig(true);
  };

  const handleSaveConfig = () => {
    // In a real app, this would make an API call to update the client's configuration
    console.log(`Updated configuration for ${client.name}:`, tempConfig);
    setIsEditingConfig(false);
  };

  const handleCancelConfigEdit = () => {
    setTempConfig({
      tenantName: client.config.tenantName,
      isActive: client.config.isActive
    });
    setIsEditingConfig(false);
  };

  // Calculate license usage (simplified)
  const usedLicenses = availableProducts.filter(p => p.licensed).length;

  return {
    // State
    activeTab,
    siteSearchTerm,
    selectedError,
    isErrorModalOpen,
    processingPackage,
    
    // Computed values
    availableProducts,
    filteredSites,
    tabs,
    
    // Actions
    setActiveTab,
    setSiteSearchTerm,
    handleRetry,
    handleViewError,
    closeErrorModal,
    
    // License management
    licenseCount,
    isEditingLicenses,
    tempLicenseCount,
    setTempLicenseCount,
    usedLicenses,
    handleEditLicenses,
    handleSaveLicenses,
    handleCancelLicenseEdit,
    
    // Configuration management
    isEditingConfig,
    tempConfig,
    setTempConfig,
    handleEditConfig,
    handleSaveConfig,
    handleCancelConfigEdit,
  };
};