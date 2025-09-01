import { useState } from 'react';
import type { Package } from "@shared/schema";
import type { OverallStatus } from "./useClientDashboardLogic";

export const useSiteDeploymentsLogic = () => {
  const [isOpen, setIsOpen] = useState(true);

  const getSiteStatus = (packages: Package[]): OverallStatus => {
    if (packages.some(p => p.status === 'error')) return 'error';
    if (packages.some(p => p.status === 'in-progress')) return 'in-progress';
    if (packages.some(p => p.status === 'outdated')) return 'outdated';
    return 'up-to-date';
  };

  const isStale = (dateString: string): boolean => {
    const date = new Date(dateString);
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
    return date < sixMonthsAgo;
  };

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toISOString().split('T')[0];
  };

  const toggleExpanded = () => {
    setIsOpen(!isOpen);
  };

  return {
    isOpen,
    getSiteStatus,
    isStale,
    formatDate,
    toggleExpanded,
  };
};