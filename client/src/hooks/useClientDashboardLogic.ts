import { useState, useMemo, useEffect } from 'react';
import type { ClientWithSites } from "@shared/schema";

export type OverallStatus = 'error' | 'in-progress' | 'outdated' | 'up-to-date';

export interface ClientWithStatus extends ClientWithSites {
  overallStatus: OverallStatus;
}

// Improved type safety - only allow sorting on existing client properties
type SortableClientKeys = keyof Pick<ClientWithSites, 'name' | 'tenantId'>;

export interface SortConfig {
  key: SortableClientKeys;
  direction: 'ascending' | 'descending';
}

// Async data state interface
export interface AsyncDataState {
  isLoading: boolean;
  error: string | null;
  data: ClientWithSites[];
}

export const useClientDashboardLogic = (initialClients?: ClientWithSites[]) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [sortConfig, setSortConfig] = useState<SortConfig>({ key: 'name', direction: 'ascending' });
  
  // Async data state
  const [asyncState, setAsyncState] = useState<AsyncDataState>({
    isLoading: false,
    error: null,
    data: initialClients || []
  });

  // Mock API call for demonstration - in real app this would be an actual API call
  const fetchClients = async () => {
    if (initialClients) {
      // If initial data is provided, use it (for backward compatibility)
      setAsyncState({ isLoading: false, error: null, data: initialClients });
      return;
    }

    setAsyncState(prev => ({ ...prev, isLoading: true, error: null }));
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // In real app: const response = await fetch('/api/clients');
      // For now, use empty array as fallback
      setAsyncState({ isLoading: false, error: null, data: [] });
    } catch (error) {
      setAsyncState({ 
        isLoading: false, 
        error: error instanceof Error ? error.message : 'Failed to fetch clients',
        data: []
      });
    }
  };

  // Fetch data on component mount
  useEffect(() => {
    fetchClients();
  }, []);

  const getOverallStatus = (client: ClientWithSites): OverallStatus => {
    const statuses = client.sites.flatMap(s => s.packages.map(p => p.status));
    if (statuses.includes('error')) return 'error';
    if (statuses.includes('in-progress')) return 'in-progress';
    if (statuses.includes('outdated')) return 'outdated';
    return 'up-to-date';
  };

  const clientsWithStatus: ClientWithStatus[] = useMemo(() => 
    asyncState.data.map(c => ({...c, overallStatus: getOverallStatus(c)})), 
    [asyncState.data]
  );

  const sortedAndFilteredClients = useMemo(() => {
    let sortableItems = [...clientsWithStatus];
    
    // Filter logic
    sortableItems = sortableItems.filter(client => {
      const matchesFilter = activeFilter === 'all' || client.overallStatus === activeFilter;
      const matchesSearch = client.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           client.tenantId.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesFilter && matchesSearch;
    });

    // Sort logic
    if (sortConfig.key !== null) {
      sortableItems.sort((a, b) => {
        const aValue = sortConfig.key === 'name' ? a.name : a.tenantId;
        const bValue = sortConfig.key === 'name' ? b.name : b.tenantId;
        
        if (aValue < bValue) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [clientsWithStatus, searchTerm, activeFilter, sortConfig]);

  const requestSort = (key: SortableClientKeys) => {
    let direction: 'ascending' | 'descending' = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  const filterTabs = [
    { name: 'All', status: 'all' },
    { name: 'Error', status: 'error' },
    { name: 'Outdated', status: 'outdated' },
    { name: 'In Progress', status: 'in-progress' },
  ];

  return {
    // Data states
    isLoading: asyncState.isLoading,
    error: asyncState.error,
    clients: asyncState.data,
    
    // UI state
    searchTerm,
    setSearchTerm,
    activeFilter,
    setActiveFilter,
    sortConfig,
    
    // Computed values
    sortedAndFilteredClients,
    
    // Actions
    requestSort,
    refetchClients: fetchClients,
    
    // Constants
    filterTabs,
  };
};