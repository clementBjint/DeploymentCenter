import { useState, useMemo } from 'react';
import type { ClientWithSites } from "@shared/schema";

export type OverallStatus = 'error' | 'in-progress' | 'outdated' | 'up-to-date';

export interface ClientWithStatus extends ClientWithSites {
  overallStatus: OverallStatus;
}

export interface SortConfig {
  key: string;
  direction: 'ascending' | 'descending';
}

export const useClientDashboardLogic = (clients: ClientWithSites[]) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [sortConfig, setSortConfig] = useState<SortConfig>({ key: 'name', direction: 'ascending' });

  const getOverallStatus = (client: ClientWithSites): OverallStatus => {
    const statuses = client.sites.flatMap(s => s.packages.map(p => p.status));
    if (statuses.includes('error')) return 'error';
    if (statuses.includes('in-progress')) return 'in-progress';
    if (statuses.includes('outdated')) return 'outdated';
    return 'up-to-date';
  };

  const clientsWithStatus: ClientWithStatus[] = useMemo(() => 
    clients.map(c => ({...c, overallStatus: getOverallStatus(c)})), 
    [clients]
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

  const requestSort = (key: string) => {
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
    searchTerm,
    setSearchTerm,
    activeFilter,
    setActiveFilter,
    sortConfig,
    sortedAndFilteredClients,
    requestSort,
    filterTabs,
  };
};