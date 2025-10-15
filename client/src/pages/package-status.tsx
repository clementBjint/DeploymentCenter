import { useState } from 'react';
import { Box, Flex } from '@chakra-ui/react';
import { 
  Package, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  Search,
  ChevronRight,
  Calendar,
  ChevronDown
} from 'lucide-react';
import { Header } from '../components/dashboard/Header';
import { Sidebar } from '../components/layout/Sidebar';

const mockData = {
  'webparts': {
    name: 'Jint365 - WebParts',
    description: 'Core web parts collection for SharePoint Online',
    versions: {
      '3.2.0': {
        releaseDate: '2025-10-08T09:00:00',
        ring: 0,
        deployments: [
          { client: 'Acme Corporation', tenant: 'acme.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '3.2.0', deployed: '2025-10-09' },
          { client: 'Advanced Systems', tenant: 'advancedsystems.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'error', installed: '3.1.5', deployed: '2025-10-08', error: 'E_PERM_DENIED: The remote server returned an error: (401) Unauthorized.' },
          { client: 'Legacy Systems Inc', tenant: 'legacy.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'out-of-date', installed: '3.0.5', deployed: '2025-08-15' },
        ]
      },
      '3.1.5': {
        releaseDate: '2025-09-25T11:30:00',
        ring: 0,
        deployments: [
          { client: 'Alpha Systems', tenant: 'alphasystems.onmicrosoft.com', siteName: 'Main App Catalog', siteUrl: '.../sites/apps', status: 'up-to-date', installed: '3.1.5', deployed: '2025-09-26' },
          { client: 'Apex Industries', tenant: 'apexindustries.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '3.1.5', deployed: '2025-09-26' },
        ]
      },
      '3.1.0': {
        releaseDate: '2025-09-10T14:00:00',
        ring: 1,
        deployments: [
          { client: 'Beta Technologies', tenant: 'betatechnologies.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '3.1.0', deployed: '2025-09-11' },
          { client: 'Business Solutions', tenant: 'businesssolutions.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '3.1.0', deployed: '2025-09-12' },
        ]
      },
      '3.0.8': {
        releaseDate: '2025-08-28T10:15:00',
        ring: 1,
        deployments: [
          { client: 'Chi Technologies', tenant: 'chitechnologies.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '3.0.8', deployed: '2025-08-29' },
          { client: 'Cloud Technologies', tenant: 'cloudtechnologies.onmicrosoft.com', siteName: 'Apps', siteUrl: '.../sites/apps', status: 'up-to-date', installed: '3.0.8', deployed: '2025-08-30' },
        ]
      },
      '3.0.5': {
        releaseDate: '2025-08-15T15:45:00',
        ring: 2,
        deployments: [
          { client: 'Contoso Ltd.', tenant: 'contoso.onmicrosoft.com', siteName: 'Global App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '3.0.5', deployed: '2025-08-16' },
          { client: 'Crest Corp', tenant: 'crestcorp.onmicrosoft.com', siteName: 'Default Catalog', siteUrl: '.../sites/apps', status: 'up-to-date', installed: '3.0.5', deployed: '2025-08-17' },
        ]
      },
      '3.0.0': {
        releaseDate: '2025-08-01T09:00:00',
        ring: 2,
        deployments: [
          { client: 'Delta Airlines', tenant: 'delta.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '3.0.0', deployed: '2025-08-02' },
          { client: 'Echo Systems', tenant: 'echo.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '3.0.0', deployed: '2025-08-03' },
        ]
      },
      '2.9.2': {
        releaseDate: '2025-07-20T13:30:00',
        ring: 2,
        deployments: [
          { client: 'Falcon Industries', tenant: 'falcon.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '2.9.2', deployed: '2025-07-21' },
        ]
      },
      '2.9.0': {
        releaseDate: '2025-07-05T11:00:00',
        ring: 2,
        deployments: [
          { client: 'Global Tech', tenant: 'globaltech.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '2.9.0', deployed: '2025-07-06' },
        ]
      },
      '2.8.5': {
        releaseDate: '2025-06-20T14:30:00',
        ring: 2,
        deployments: [
          { client: 'Harbor Systems', tenant: 'harbor.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '2.8.5', deployed: '2025-06-21' },
        ]
      },
      '2.8.0': {
        releaseDate: '2025-06-01T10:00:00',
        ring: 2,
        deployments: [
          { client: 'Innovation Labs', tenant: 'innovationlabs.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '2.8.0', deployed: '2025-06-02' },
        ]
      }
    }
  },
  'newsletter': {
    name: 'Jint365 - Newsletter',
    description: 'Newsletter web part for SharePoint Online',
    versions: {
      '1.12.0': {
        releaseDate: '2025-10-05T10:30:00',
        ring: 0,
        deployments: [
          { client: 'Acme Corporation', tenant: 'acme.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '1.12.0', deployed: '2025-10-06' },
          { client: 'Advanced Systems', tenant: 'advancedsystems.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '1.12.0', deployed: '2025-10-06' },
          { client: 'Alpha Systems', tenant: 'alphasystems.onmicrosoft.com', siteName: 'Main App Catalog', siteUrl: '.../sites/apps', status: 'in-progress', installed: '1.11.5', deployed: '2025-10-05' },
        ]
      },
      '1.11.5': {
        releaseDate: '2025-09-20T14:15:00',
        ring: 0,
        deployments: [
          { client: 'Apex Industries', tenant: 'apexindustries.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '1.11.5', deployed: '2025-09-21' },
          { client: 'Beta Technologies', tenant: 'betatechnologies.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '1.11.5', deployed: '2025-09-21' },
          { client: 'Business Solutions', tenant: 'businesssolutions.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'error', installed: '1.11.0', deployed: '2025-09-20', error: 'E_PERM_DENIED: The remote server returned an error: (401) Unauthorized.' },
        ]
      },
      '1.11.0': {
        releaseDate: '2025-09-01T09:00:00',
        ring: 1,
        deployments: [
          { client: 'Chi Technologies', tenant: 'chitechnologies.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '1.11.0', deployed: '2025-09-02' },
          { client: 'Cloud Technologies', tenant: 'cloudtechnologies.onmicrosoft.com', siteName: 'Apps', siteUrl: '.../sites/apps', status: 'up-to-date', installed: '1.11.0', deployed: '2025-09-02' },
          { client: 'Contoso Ltd.', tenant: 'contoso.onmicrosoft.com', siteName: 'Global App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '1.11.0', deployed: '2025-09-03' },
        ]
      },
      '1.10.8': {
        releaseDate: '2025-08-15T16:30:00',
        ring: 1,
        deployments: [
          { client: 'Crest Corp', tenant: 'crestcorp.onmicrosoft.com', siteName: 'Default Catalog', siteUrl: '.../sites/apps', status: 'up-to-date', installed: '1.10.8', deployed: '2025-08-16' },
          { client: 'Delta Airlines', tenant: 'delta.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '1.10.8', deployed: '2025-08-17' },
          { client: 'Echo Systems', tenant: 'echo.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'error', installed: '1.10.5', deployed: '2025-08-15', error: 'E_CATALOG_LOCKED: The app catalog is currently undergoing maintenance.' },
        ]
      },
      '1.10.5': {
        releaseDate: '2025-08-01T11:45:00',
        ring: 2,
        deployments: [
          { client: 'Falcon Industries', tenant: 'falcon.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '1.10.5', deployed: '2025-08-02' },
          { client: 'Global Tech', tenant: 'globaltech.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '1.10.5', deployed: '2025-08-02' },
        ]
      },
      '1.9.2': {
        releaseDate: '2025-07-20T13:20:00',
        ring: 2,
        deployments: [
          { client: 'Harbor Systems', tenant: 'harbor.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '1.9.2', deployed: '2025-07-21' },
          { client: 'Innovation Labs', tenant: 'innovationlabs.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '1.9.2', deployed: '2025-07-22' },
          { client: 'Jupiter Corp', tenant: 'jupiter.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '1.9.2', deployed: '2025-07-21' },
        ]
      },
      '1.8.2': {
        releaseDate: '2025-07-08T16:45:00',
        ring: 0,
        deployments: [
          { client: 'Acme Corporation', tenant: 'acme.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '1.8.2', deployed: '2025-07-10' },
          { client: 'Advanced Systems', tenant: 'advancedsystems.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '1.8.2', deployed: '2025-07-10' },
          { client: 'Alpha Systems', tenant: 'alphasystems.onmicrosoft.com', siteName: 'Main App Catalog', siteUrl: '.../sites/apps', status: 'error', installed: '1.8.1', deployed: '2025-07-09', error: 'E_CATALOG_LOCKED: The app catalog is currently undergoing maintenance.' },
          { client: 'Apex Industries', tenant: 'apexindustries.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '1.8.2', deployed: '2025-07-10' },
          { client: 'Beta Technologies', tenant: 'betatechnologies.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'error', installed: '1.8.0', deployed: '2025-07-08', error: 'TIMEOUT: The deployment operation timed out after 30 minutes.' },
          { client: 'Bouygues TF1', tenant: 'tf1.onmicrosoft.com', siteName: 'Corp Catalog', siteUrl: '.../sites/m365apps', status: 'in-progress', installed: '1.8.1', deployed: '2025-06-20' },
          { client: 'Business Solutions', tenant: 'businesssolutions.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '1.8.2', deployed: '2025-07-10' },
          { client: 'Chi Technologies', tenant: 'chitechnologies.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'error', installed: '1.8.1', deployed: '2025-07-05', error: 'E_PKG_INVALID: The provided package is corrupted or has an invalid signature.' },
        ]
      },
      '1.8.1': {
        releaseDate: '2025-06-15T11:20:00',
        ring: 1,
        deployments: [
          { client: 'Crest Corp', tenant: 'crestcorp.onmicrosoft.com', siteName: 'Default Catalog', siteUrl: '.../sites/apps', status: 'up-to-date', installed: '1.8.1', deployed: '2025-06-18' },
          { client: 'Delta Airlines', tenant: 'delta.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '1.8.1', deployed: '2025-06-16' },
          { client: 'Echo Systems', tenant: 'echo.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '1.8.1', deployed: '2025-06-17' },
        ]
      },
      '1.7.5': {
        releaseDate: '2025-05-28T10:00:00',
        ring: 2,
        deployments: [
          { client: 'Falcon Industries', tenant: 'falcon.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '1.7.5', deployed: '2025-05-29' },
          { client: 'Global Tech', tenant: 'globaltech.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '1.7.5', deployed: '2025-05-30' },
        ]
      },
      '1.6.0': {
        releaseDate: '2025-05-01T14:30:00',
        ring: 2,
        deployments: [
          { client: 'Harbor Systems', tenant: 'harbor.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '1.6.0', deployed: '2025-05-02' },
          { client: 'Innovation Labs', tenant: 'innovationlabs.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '1.6.0', deployed: '2025-05-03' },
        ]
      }
    }
  },
  'translator': {
    name: 'Jint365 - Translator',
    description: 'Multilingual content translation web part',
    versions: {
      '2.5.0': {
        releaseDate: '2025-10-01T13:00:00',
        ring: 0,
        deployments: [
          { client: 'Acme Corporation', tenant: 'acme.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '2.5.0', deployed: '2025-10-02' },
          { client: 'Advanced Systems', tenant: 'advancedsystems.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '2.5.0', deployed: '2025-10-02' },
        ]
      },
      '2.4.5': {
        releaseDate: '2025-09-15T10:30:00',
        ring: 0,
        deployments: [
          { client: 'Beta Technologies', tenant: 'betatechnologies.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'error', installed: '2.4.0', deployed: '2025-09-15', error: 'E_NETWORK_ERROR: Connection to the remote server could not be established.' },
          { client: 'Business Solutions', tenant: 'businesssolutions.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '2.4.5', deployed: '2025-09-16' },
        ]
      },
      '2.4.0': {
        releaseDate: '2025-09-01T14:00:00',
        ring: 1,
        deployments: [
          { client: 'Chi Technologies', tenant: 'chitechnologies.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '2.4.0', deployed: '2025-09-02' },
          { client: 'Cloud Technologies', tenant: 'cloudtechnologies.onmicrosoft.com', siteName: 'Apps', siteUrl: '.../sites/apps', status: 'up-to-date', installed: '2.4.0', deployed: '2025-09-03' },
        ]
      },
      '2.3.8': {
        releaseDate: '2025-08-20T11:15:00',
        ring: 1,
        deployments: [
          { client: 'Contoso Ltd.', tenant: 'contoso.onmicrosoft.com', siteName: 'Global App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '2.3.8', deployed: '2025-08-21' },
        ]
      },
      '2.3.5': {
        releaseDate: '2025-08-05T09:30:00',
        ring: 2,
        deployments: [
          { client: 'Crest Corp', tenant: 'crestcorp.onmicrosoft.com', siteName: 'Default Catalog', siteUrl: '.../sites/apps', status: 'up-to-date', installed: '2.3.5', deployed: '2025-08-06' },
        ]
      },
      '2.3.0': {
        releaseDate: '2025-07-25T15:00:00',
        ring: 2,
        deployments: [
          { client: 'Delta Airlines', tenant: 'delta.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '2.3.0', deployed: '2025-07-26' },
        ]
      },
      '2.2.5': {
        releaseDate: '2025-07-10T12:45:00',
        ring: 2,
        deployments: [
          { client: 'Echo Systems', tenant: 'echo.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '2.2.5', deployed: '2025-07-11' },
        ]
      },
      '2.2.0': {
        releaseDate: '2025-06-28T10:00:00',
        ring: 2,
        deployments: [
          { client: 'Falcon Industries', tenant: 'falcon.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '2.2.0', deployed: '2025-06-29' },
        ]
      },
      '2.1.5': {
        releaseDate: '2025-06-15T14:30:00',
        ring: 2,
        deployments: [
          { client: 'Global Tech', tenant: 'globaltech.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '2.1.5', deployed: '2025-06-16' },
        ]
      },
      '2.1.0': {
        releaseDate: '2025-06-01T11:00:00',
        ring: 2,
        deployments: [
          { client: 'Harbor Systems', tenant: 'harbor.onmicrosoft.com', siteName: 'App Catalog', siteUrl: '.../sites/appcatalog', status: 'up-to-date', installed: '2.1.0', deployed: '2025-06-02' },
        ]
      }
    }
  }
};

type Status = 'up-to-date' | 'error' | 'outdated' | 'in-progress';
type ViewTab = 'all-versions' | 'version-details';

interface Deployment {
  client: string;
  tenant: string;
  siteName: string;
  siteUrl: string;
  status: Status;
  installed: string;
  deployed: string;
  error?: string;
}

interface VersionSummary {
  version: string;
  releaseDate: string;
  ring: number;
  clientCount: number;
  deployedCount: number;
  totalCount: number;
  status: 'done' | 'in-progress' | 'error';
}

const StatusBadge = ({ status }: { status: Status | 'done' | 'out-of-date' }) => {
  const styles = {
    'up-to-date': 'bg-green-100 text-green-800',
    'done': 'bg-green-100 text-green-800',
    'error': 'bg-red-100 text-red-800',
    'outdated': 'bg-amber-100 text-amber-800',
    'out-of-date': 'bg-orange-100 text-orange-800',
    'in-progress': 'bg-blue-100 text-blue-800'
  };

  const text = {
    'up-to-date': 'Up-to-date',
    'done': 'Done',
    'error': 'Error',
    'outdated': 'Outdated',
    'out-of-date': 'Out of date',
    'in-progress': 'In Progress'
  };

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${styles[status]}`}>
      {text[status]}
    </span>
  );
};

export default function PackageStatus() {
  const [selectedPackage, setSelectedPackage] = useState<keyof typeof mockData>('newsletter');
  const [viewTab, setViewTab] = useState<ViewTab>('all-versions');
  const [selectedVersion, setSelectedVersion] = useState('');
  const [currentFilter, setCurrentFilter] = useState<Status | 'all'>('all');
  const [versionFilter, setVersionFilter] = useState<string>('all');
  const [ringFilter, setRingFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [errorModalOpen, setErrorModalOpen] = useState(false);
  const [selectedError, setSelectedError] = useState<{ client: string; siteName: string; error: string } | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [versionDropdownOpen, setVersionDropdownOpen] = useState(false);
  const [ringDropdownOpen, setRingDropdownOpen] = useState(false);

  const packageData = mockData[selectedPackage];

  // Get version summaries for the package
  const getVersionSummaries = (): VersionSummary[] => {
    const versions = Object.keys(packageData.versions);
    
    return versions.map(version => {
      const versionData = (packageData.versions as any)[version];
      const deployments: Deployment[] = versionData.deployments || [];
      
      // Get unique clients
      const uniqueClients = new Set(deployments.map(d => d.client));
      const clientCount = uniqueClients.size;
      
      // Count deployed (up-to-date status)
      const deployedCount = deployments.filter(d => d.status === 'up-to-date').length;
      const totalCount = deployments.length;
      
      // Determine overall status
      const hasErrors = deployments.some(d => d.status === 'error');
      const hasInProgress = deployments.some(d => d.status === 'in-progress');
      const allDone = deployments.every(d => d.status === 'up-to-date');
      
      let status: 'done' | 'in-progress' | 'error' = 'done';
      if (hasErrors) status = 'error';
      else if (hasInProgress || !allDone) status = 'in-progress';
      
      return {
        version,
        releaseDate: versionData.releaseDate,
        ring: versionData.ring || 0,
        clientCount,
        deployedCount,
        totalCount,
        status
      };
    }).sort((a, b) => {
      // Sort by version number descending
      const aParts = a.version.split('.').map(Number);
      const bParts = b.version.split('.').map(Number);
      for (let i = 0; i < Math.max(aParts.length, bParts.length); i++) {
        const aNum = aParts[i] || 0;
        const bNum = bParts[i] || 0;
        if (aNum !== bNum) return bNum - aNum;
      }
      return 0;
    });
  };

  const versionSummaries = getVersionSummaries();

  // Get all deployments across all versions for the "all clients" view
  const getAllDeployments = (): (Deployment & { version: string })[] => {
    const allDeployments: (Deployment & { version: string })[] = [];
    Object.entries(packageData.versions).forEach(([version, versionData]) => {
      const deployments = (versionData as any).deployments || [];
      deployments.forEach((d: Deployment) => {
        allDeployments.push({ ...d, version });
      });
    });
    return allDeployments;
  };

  const allClientDeployments = getAllDeployments();

  // Filter for version details view
  const deployments: Deployment[] = selectedVersion
    ? (packageData.versions as any)[selectedVersion]?.deployments || []
    : [];

  // Get unique installed versions for the version filter
  const uniqueInstalledVersions = Array.from(
    new Set(allClientDeployments.map(d => d.installed))
  ).sort((a, b) => {
    const aParts = a.split('.').map(Number);
    const bParts = b.split('.').map(Number);
    for (let i = 0; i < Math.max(aParts.length, bParts.length); i++) {
      const aNum = aParts[i] || 0;
      const bNum = bParts[i] || 0;
      if (aNum !== bNum) return bNum - aNum;
    }
    return 0;
  });

  const filteredDeployments = (viewTab === 'all-versions' ? [] : viewTab === 'version-details' && selectedVersion ? deployments : allClientDeployments).filter((d: Deployment) => {
    const matchesFilter = currentFilter === 'all' || d.status === currentFilter;
    const matchesVersionFilter = versionFilter === 'all' || d.installed === versionFilter;
    
    // Get ring for this deployment by finding its version in the versions object
    const deploymentVersion = selectedVersion || (d as any).version;
    const deploymentRing = deploymentVersion ? (packageData.versions as any)[deploymentVersion]?.ring : undefined;
    const matchesRingFilter = ringFilter === 'all' || (deploymentRing !== undefined && deploymentRing.toString() === ringFilter);
    
    const matchesSearch = searchQuery === '' || 
      d.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.siteName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.tenant.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesVersionFilter && matchesRingFilter && matchesSearch;
  });

  const handleViewDetails = (version: string) => {
    setSelectedVersion('');
    setVersionFilter(version);
    setViewTab('version-details');
  };

  const handlePackageChange = (packageKey: keyof typeof mockData) => {
    setSelectedPackage(packageKey);
    setViewTab('all-versions');
    setSelectedVersion('');
    setCurrentFilter('all');
    setVersionFilter('all');
    setRingFilter('all');
    setSearchQuery('');
    setDropdownOpen(false);
  };

  const formatDateTime = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleString('en-US', { 
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Calculate package overview stats
  const latestVersion = versionSummaries[0]?.version || 'N/A';

  // Calculate status breakdown when a specific version is selected
  const versionStatusBreakdown = versionFilter !== 'all' ? {
    upToDate: filteredDeployments.filter(d => d.status === 'up-to-date').length,
    outOfDate: filteredDeployments.filter(d => d.status === 'out-of-date').length,
    error: filteredDeployments.filter(d => d.status === 'error').length,
    inProgress: filteredDeployments.filter(d => d.status === 'in-progress').length,
    total: filteredDeployments.length
  } : null;

  return (
    <Box minH="100vh" bg="white">
      <Header />
      <Flex>
        <Sidebar />
        <Box flex="1" minH="calc(100vh - 4rem)">
          <main className="py-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Package Header with Dropdown */}
              <div className="mb-8">
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200 shadow-sm">
                  <div className="flex items-start justify-between flex-wrap gap-4">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="p-3 bg-blue-600 rounded-xl shadow-md">
                        <Package className="h-8 w-8 text-white" />
                      </div>
                      <div className="flex-1">
                        {/* Package Selector Dropdown and Version Filter */}
                        <div className="flex items-center gap-3 mb-3 flex-wrap">
                          <div className="relative inline-block">
                            <button
                              onClick={() => setDropdownOpen(!dropdownOpen)}
                              className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 rounded-lg shadow-sm hover:bg-slate-50 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                              data-testid="button-package-selector"
                            >
                              <span className="text-sm font-semibold text-slate-900">{packageData.name}</span>
                              <ChevronDown className={`h-4 w-4 text-slate-500 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
                            </button>
                            
                            {dropdownOpen && (
                              <>
                                <div 
                                  className="fixed inset-0 z-10" 
                                  onClick={() => setDropdownOpen(false)}
                                />
                                <div className="absolute z-20 mt-2 w-72 bg-white rounded-lg shadow-xl border border-slate-200 py-1">
                                  {Object.entries(mockData).map(([key, pkg]) => (
                                    <button
                                      key={key}
                                      onClick={() => handlePackageChange(key as keyof typeof mockData)}
                                      className={`w-full text-left px-4 py-3 hover:bg-slate-50 transition-colors ${
                                        selectedPackage === key ? 'bg-blue-50' : ''
                                      }`}
                                      data-testid={`option-package-${key}`}
                                    >
                                      <div className="font-medium text-slate-900">{pkg.name}</div>
                                      <div className="text-xs text-slate-500 mt-1">{pkg.description}</div>
                                    </button>
                                  ))}
                                </div>
                              </>
                            )}
                          </div>

                          {/* Version Filter - only show in Clients tab without specific version */}
                          {viewTab === 'version-details' && !selectedVersion && (
                            <>
                              <div className="relative inline-block">
                                <button
                                  onClick={() => setVersionDropdownOpen(!versionDropdownOpen)}
                                  className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 rounded-lg shadow-sm hover:bg-slate-50 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                                  data-testid="button-version-filter"
                                >
                                  <span className="text-sm font-semibold text-slate-900">{versionFilter === 'all' ? 'All Versions' : `Version ${versionFilter}`}</span>
                                  <ChevronDown className={`h-4 w-4 text-slate-500 transition-transform ${versionDropdownOpen ? 'rotate-180' : ''}`} />
                                </button>
                                
                                {versionDropdownOpen && (
                                  <>
                                    <div 
                                      className="fixed inset-0 z-10" 
                                      onClick={() => setVersionDropdownOpen(false)}
                                    />
                                    <div className="absolute z-20 mt-2 w-48 bg-white rounded-lg shadow-xl border border-slate-200 py-1 max-h-64 overflow-y-auto">
                                      <button
                                        onClick={() => {
                                          setVersionFilter('all');
                                          setVersionDropdownOpen(false);
                                        }}
                                        className={`w-full text-left px-4 py-2 hover:bg-slate-50 transition-colors text-sm ${
                                          versionFilter === 'all' ? 'bg-blue-50 text-blue-900 font-medium' : 'text-slate-700'
                                        }`}
                                        data-testid="option-version-all"
                                      >
                                        All Versions
                                      </button>
                                      {uniqueInstalledVersions.map((version) => (
                                        <button
                                          key={version}
                                          onClick={() => {
                                            setVersionFilter(version);
                                            setVersionDropdownOpen(false);
                                          }}
                                          className={`w-full text-left px-4 py-2 hover:bg-slate-50 transition-colors text-sm ${
                                            versionFilter === version ? 'bg-blue-50 text-blue-900 font-medium' : 'text-slate-700'
                                          }`}
                                          data-testid={`option-version-${version}`}
                                        >
                                          Version {version}
                                        </button>
                                      ))}
                                    </div>
                                  </>
                                )}
                              </div>
                              
                              {/* Ring Filter */}
                              <div className="relative inline-block">
                                <button
                                  onClick={() => setRingDropdownOpen(!ringDropdownOpen)}
                                  className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 rounded-lg shadow-sm hover:bg-slate-50 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                                  data-testid="button-ring-filter-clients"
                                >
                                  <span className="text-sm font-semibold text-slate-900">{ringFilter === 'all' ? 'All Rings' : `Ring ${ringFilter}`}</span>
                                  <ChevronDown className={`h-4 w-4 text-slate-500 transition-transform ${ringDropdownOpen ? 'rotate-180' : ''}`} />
                                </button>
                                
                                {ringDropdownOpen && (
                                  <>
                                    <div 
                                      className="fixed inset-0 z-10" 
                                      onClick={() => setRingDropdownOpen(false)}
                                    />
                                    <div className="absolute z-20 mt-2 w-40 bg-white rounded-lg shadow-xl border border-slate-200 py-1">
                                      <button
                                        onClick={() => {
                                          setRingFilter('all');
                                          setRingDropdownOpen(false);
                                        }}
                                        className={`w-full text-left px-4 py-2 hover:bg-slate-50 transition-colors text-sm ${
                                          ringFilter === 'all' ? 'bg-blue-50 text-blue-900 font-medium' : 'text-slate-700'
                                        }`}
                                        data-testid="option-ring-all-clients"
                                      >
                                        All Rings
                                      </button>
                                      {[0, 1, 2].map((ring) => (
                                        <button
                                          key={ring}
                                          onClick={() => {
                                            setRingFilter(ring.toString());
                                            setRingDropdownOpen(false);
                                          }}
                                          className={`w-full text-left px-4 py-2 hover:bg-slate-50 transition-colors text-sm ${
                                            ringFilter === ring.toString() ? 'bg-blue-50 text-blue-900 font-medium' : 'text-slate-700'
                                          }`}
                                          data-testid={`option-ring-${ring}-clients`}
                                        >
                                          Ring {ring}
                                        </button>
                                      ))}
                                    </div>
                                  </>
                                )}
                              </div>
                            </>
                          )}
                        </div>
                        
                        <p className="text-slate-600 mb-4">{packageData.description}</p>
                        
                        <div className="flex items-center gap-6 flex-wrap">
                          {/* Show Latest Version when no specific version filter is active */}
                          {!versionStatusBreakdown && (
                            <div className="flex items-center gap-2">
                              <div className="p-2 bg-blue-100 rounded-lg">
                                <Calendar className="h-4 w-4 text-blue-600" />
                              </div>
                              <div>
                                <div className="text-xs text-slate-500 font-medium">Latest Version</div>
                                <div className="text-sm font-bold text-slate-900">{latestVersion}</div>
                              </div>
                            </div>
                          )}

                          {/* Show Status Breakdown when specific version is selected */}
                          {versionStatusBreakdown && (
                            <>
                              <div className="flex items-center gap-2">
                                <div className="p-2 bg-green-100 rounded-lg">
                                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                                </div>
                                <div>
                                  <div className="text-xs text-slate-500 font-medium">Up to Date</div>
                                  <div className="text-sm font-bold text-slate-900">{versionStatusBreakdown.upToDate}</div>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <div className="p-2 bg-orange-100 rounded-lg">
                                  <AlertTriangle className="h-4 w-4 text-orange-600" />
                                </div>
                                <div>
                                  <div className="text-xs text-slate-500 font-medium">Out of date</div>
                                  <div className="text-sm font-bold text-slate-900">{versionStatusBreakdown.outOfDate}</div>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <div className="p-2 bg-red-100 rounded-lg">
                                  <XCircle className="h-4 w-4 text-red-600" />
                                </div>
                                <div>
                                  <div className="text-xs text-slate-500 font-medium">Error</div>
                                  <div className="text-sm font-bold text-slate-900">{versionStatusBreakdown.error}</div>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <div className="p-2 bg-yellow-100 rounded-lg">
                                  <AlertTriangle className="h-4 w-4 text-yellow-600" />
                                </div>
                                <div>
                                  <div className="text-xs text-slate-500 font-medium">In Progress</div>
                                  <div className="text-sm font-bold text-slate-900">{versionStatusBreakdown.inProgress}</div>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <div className="p-2 bg-blue-100 rounded-lg">
                                  <Package className="h-4 w-4 text-blue-600" />
                                </div>
                                <div>
                                  <div className="text-xs text-slate-500 font-medium">Total Clients</div>
                                  <div className="text-sm font-bold text-slate-900">{versionStatusBreakdown.total}</div>
                                </div>
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tab Navigation */}
              <div className="mb-6">
                <div className="border-b border-slate-200">
                  <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                    <button
                      onClick={() => {
                        setViewTab('all-versions');
                        setSelectedVersion('');
                        setCurrentFilter('all');
                        setVersionFilter('all');
                        setSearchQuery('');
                      }}
                      className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                        viewTab === 'all-versions'
                          ? 'border-blue-600 text-blue-900'
                          : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                      }`}
                      data-testid="tab-all-versions"
                    >
                      Versions
                    </button>
                    <button
                      onClick={() => {
                        if (selectedVersion) {
                          setViewTab('version-details');
                        } else {
                          setViewTab('version-details');
                          setCurrentFilter('all');
                          setVersionFilter('all');
                          setRingFilter('all');
                          setSearchQuery('');
                        }
                      }}
                      className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
                        viewTab === 'version-details'
                          ? 'border-blue-600 text-blue-900'
                          : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                      }`}
                      data-testid="tab-version-details"
                    >
                      {selectedVersion ? `Version ${selectedVersion} - Clients` : 'Clients'}
                    </button>
                  </nav>
                </div>
              </div>

              {/* All Versions Table */}
              {viewTab === 'all-versions' && (
                <div className="bg-white shadow sm:rounded-lg">
                  <div className="px-4 sm:px-6 py-4 border-b border-slate-200">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <h3 className="text-lg font-semibold text-slate-900">Version Overview</h3>
                      
                      {/* Ring Filter */}
                      <div className="relative inline-block">
                        <button
                          onClick={() => setRingDropdownOpen(!ringDropdownOpen)}
                          className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 rounded-lg shadow-sm hover:bg-slate-50 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                          data-testid="button-ring-filter"
                        >
                          <span className="text-sm font-semibold text-slate-900">{ringFilter === 'all' ? 'All Rings' : `Ring ${ringFilter}`}</span>
                          <ChevronDown className={`h-4 w-4 text-slate-500 transition-transform ${ringDropdownOpen ? 'rotate-180' : ''}`} />
                        </button>
                        
                        {ringDropdownOpen && (
                          <>
                            <div 
                              className="fixed inset-0 z-10" 
                              onClick={() => setRingDropdownOpen(false)}
                            />
                            <div className="absolute z-20 mt-2 w-40 bg-white rounded-lg shadow-xl border border-slate-200 py-1">
                              <button
                                onClick={() => {
                                  setRingFilter('all');
                                  setRingDropdownOpen(false);
                                }}
                                className={`w-full text-left px-4 py-2 hover:bg-slate-50 transition-colors text-sm ${
                                  ringFilter === 'all' ? 'bg-blue-50 text-blue-900 font-medium' : 'text-slate-700'
                                }`}
                                data-testid="option-ring-all"
                              >
                                All Rings
                              </button>
                              {[0, 1, 2].map((ring) => (
                                <button
                                  key={ring}
                                  onClick={() => {
                                    setRingFilter(ring.toString());
                                    setRingDropdownOpen(false);
                                  }}
                                  className={`w-full text-left px-4 py-2 hover:bg-slate-50 transition-colors text-sm ${
                                    ringFilter === ring.toString() ? 'bg-blue-50 text-blue-900 font-medium' : 'text-slate-700'
                                  }`}
                                  data-testid={`option-ring-${ring}`}
                                >
                                  Ring {ring}
                                </button>
                              ))}
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-200">
                      <thead className="bg-slate-50">
                        <tr>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Version Number</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Released At</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider"># Clients</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Ring</th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                          <th scope="col" className="relative px-6 py-3">
                            <span className="sr-only">Details</span>
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-slate-200">
                        {versionSummaries.filter(v => ringFilter === 'all' || v.ring.toString() === ringFilter).map((version) => (
                          <tr key={version.version} className="hover:bg-slate-50">
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm font-medium text-slate-900">{version.version}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-slate-500">{formatDateTime(version.releaseDate)}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-slate-900">{version.clientCount}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm text-slate-900">{version.ring}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <StatusBadge status={version.status} />
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                              <button
                                onClick={() => handleViewDetails(version.version)}
                                className="text-blue-600 hover:text-blue-900 inline-flex items-center"
                                data-testid={`button-details-${version.version}`}
                              >
                                Details
                                <ChevronRight className="h-4 w-4 ml-1" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Version Details / All Clients Table */}
              {viewTab === 'version-details' && (
                <>
                  {selectedVersion && (
                    <div className="mb-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-lg font-semibold text-blue-900">
                            Version {selectedVersion}
                          </h3>
                          <p className="text-sm text-blue-700 mt-1">
                            Released: {formatDateTime((packageData.versions as any)[selectedVersion].releaseDate)}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-blue-900">{deployments.length}</div>
                          <div className="text-sm text-blue-700">Total Deployments</div>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="bg-white shadow sm:rounded-lg">
                    <div className="px-4 sm:px-6 py-4 border-b border-slate-200">
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div className="flex items-center border-b border-slate-200">
                          <nav className="-mb-px flex space-x-6" aria-label="Tabs">
                            <button
                              onClick={() => setCurrentFilter('all')}
                              className={`whitespace-nowrap py-3 px-1 text-sm ${currentFilter === 'all' ? 'border-b-2 border-blue-600 text-blue-900 font-semibold' : 'border-b-2 border-transparent text-slate-500'}`}
                              data-testid="filter-all"
                            >
                              All
                            </button>
                            <button
                              onClick={() => setCurrentFilter('out-of-date')}
                              className={`whitespace-nowrap py-3 px-1 text-sm ${currentFilter === 'out-of-date' ? 'border-b-2 border-blue-600 text-blue-900 font-semibold' : 'border-b-2 border-transparent text-slate-500'}`}
                              data-testid="filter-out-of-date"
                            >
                              Out of date
                            </button>
                            <button
                              onClick={() => setCurrentFilter('error')}
                              className={`whitespace-nowrap py-3 px-1 text-sm ${currentFilter === 'error' ? 'border-b-2 border-blue-600 text-blue-900 font-semibold' : 'border-b-2 border-transparent text-slate-500'}`}
                              data-testid="filter-error"
                            >
                              Error
                            </button>
                            <button
                              onClick={() => setCurrentFilter('in-progress')}
                              className={`whitespace-nowrap py-3 px-1 text-sm ${currentFilter === 'in-progress' ? 'border-b-2 border-blue-600 text-blue-900 font-semibold' : 'border-b-2 border-transparent text-slate-500'}`}
                              data-testid="filter-in-progress"
                            >
                              In Progress
                            </button>
                          </nav>
                        </div>
                        <div className="w-full sm:w-auto max-w-xs">
                          <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                            <input
                              type="text"
                              placeholder="Search clients or sites..."
                              value={searchQuery}
                              onChange={(e) => setSearchQuery(e.target.value)}
                              className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-sm"
                              data-testid="input-search"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {filteredDeployments.length === 0 ? (
                      <div className="text-center py-12 text-slate-500">
                        <Search className="mx-auto h-12 w-12 text-slate-400" />
                        <h3 className="mt-2 text-sm font-medium text-slate-900">No clients found</h3>
                        <p className="mt-1 text-sm text-slate-500">Your search did not match any clients.</p>
                      </div>
                    ) : (
                      <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-slate-200">
                          <thead className="bg-slate-50">
                            <tr>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Client</th>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Site</th>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Installed Version</th>
                              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Last Deployed</th>
                              <th scope="col" className="relative px-6 py-3">
                                <span className="sr-only">Actions</span>
                              </th>
                            </tr>
                          </thead>
                          <tbody className="bg-white divide-y divide-slate-200">
                            {filteredDeployments.map((deployment: any, idx: number) => (
                              <tr key={idx} className="hover:bg-slate-50" data-testid={`row-deployment-${idx}`}>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="text-sm font-medium text-slate-900">{deployment.client}</div>
                                  <div className="text-xs text-slate-400">{deployment.tenant}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="text-sm text-slate-900">{deployment.siteName}</div>
                                  <div className="text-xs text-slate-400">{deployment.siteUrl}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <StatusBadge status={deployment.status} />
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{deployment.installed}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{deployment.deployed}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                  {deployment.status === 'error' && deployment.error && (
                                    <button
                                      onClick={() => {
                                        setSelectedError({
                                          client: deployment.client,
                                          siteName: deployment.siteName,
                                          error: deployment.error!
                                        });
                                        setErrorModalOpen(true);
                                      }}
                                      className="text-red-600 hover:text-red-900"
                                      data-testid={`button-view-error-${idx}`}
                                    >
                                      View Error
                                    </button>
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          </main>
        </Box>
      </Flex>

      {/* Error Details Modal */}
      {errorModalOpen && selectedError && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center min-h-screen p-4"
          onClick={() => setErrorModalOpen(false)}
          data-testid="modal-error"
        >
          <div 
            className="bg-white rounded-lg shadow-xl max-w-lg w-full p-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <AlertTriangle size={20} className="text-red-600" />
                <h3 className="text-lg font-semibold text-gray-900">Package Error Details</h3>
              </div>
              <button
                onClick={() => setErrorModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
                data-testid="button-close-error-modal"
              >
                ✕
              </button>
            </div>
            
            {/* Content */}
            <div className="space-y-4">
              {/* Package/Client Information */}
              <div>
                <p className="font-semibold text-gray-900 mb-2">Deployment Information</p>
                <p className="text-sm text-gray-900" data-testid="text-client-name">{selectedError.client}</p>
                <p className="text-xs text-gray-500" data-testid="text-site-name">{selectedError.siteName}</p>
              </div>
              
              {/* Separator */}
              <hr className="border-gray-200" />
              
              {/* Error Alert */}
              <div className="bg-red-50 border border-red-200 rounded-md p-3">
                <div className="flex gap-2">
                  <AlertTriangle size={16} className="text-red-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">
                      Error: <code className="text-sm bg-red-100 px-1.5 py-0.5 rounded text-red-800" data-testid="text-error-code">{selectedError.error}</code>
                    </p>
                    <p className="text-sm text-gray-700 mt-1" data-testid="text-error-message">
                      Technical error details reported from deployment system
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Footer */}
            <div className="flex justify-end mt-6">
              <button
                onClick={() => setErrorModalOpen(false)}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
                data-testid="button-close-error"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </Box>
  );
}
