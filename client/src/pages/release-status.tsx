import { useState } from 'react';
import { Link } from 'wouter';
import { 
  ArrowLeft, 
  Package, 
  GitBranch, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  Loader2,
  Search
} from 'lucide-react';

const mockData = {
  'webparts': {
    name: 'Mozzaik365 - WebParts',
    versions: {
      '2.6.0': {
        releaseDate: '2025-07-15',
        deployments: [
          { client: 'Acme Corporation', tenant: 'acme.onmicrosoft.com', status: 'error', installed: '2.5.1', deployed: '2025-07-15' },
          { client: 'Advanced Systems', tenant: 'advancedsystems.onmicrosoft.com', status: 'up-to-date', installed: '2.6.0', deployed: '2025-07-16' },
          { client: 'Alpha Systems', tenant: 'alphasystems.onmicrosoft.com', status: 'up-to-date', installed: '2.6.0', deployed: '2025-07-16' },
        ]
      },
      '2.5.1': {
        releaseDate: '2025-06-20',
        deployments: [
          { client: 'Contoso Ltd.', tenant: 'contoso.onmicrosoft.com', status: 'up-to-date', installed: '2.5.1', deployed: '2025-06-22' },
          { client: 'Crest Corp', tenant: 'crestcorp.onmicrosoft.com', status: 'outdated', installed: '2.5.0', deployed: '2025-06-15' },
        ]
      }
    }
  },
  'newsletter': {
    name: 'Mozzaik365 - Newsletter',
    versions: {
      '1.8.2': {
        releaseDate: '2025-07-08',
        deployments: [
          { client: 'Acme Corporation', tenant: 'acme.onmicrosoft.com', status: 'up-to-date', installed: '1.8.2', deployed: '2025-07-10' },
          { client: 'Advanced Systems', tenant: 'advancedsystems.onmicrosoft.com', status: 'up-to-date', installed: '1.8.2', deployed: '2025-07-10' },
          { client: 'Alpha Systems', tenant: 'alphasystems.onmicrosoft.com', status: 'error', installed: '1.8.1', deployed: '2025-07-09' },
          { client: 'Apex Industries', tenant: 'apexindustries.onmicrosoft.com', status: 'up-to-date', installed: '1.8.2', deployed: '2025-07-10' },
          { client: 'Beta Technologies', tenant: 'betatechnologies.onmicrosoft.com', status: 'error', installed: '1.8.0', deployed: '2025-07-08' },
          { client: 'Bouygues TF1', tenant: 'tf1.onmicrosoft.com', status: 'outdated', installed: '1.8.1', deployed: '2025-06-20' },
          { client: 'Business Solutions', tenant: 'businesssolutions.onmicrosoft.com', status: 'up-to-date', installed: '1.8.2', deployed: '2025-07-10' },
          { client: 'Chi Technologies', tenant: 'chitechnologies.onmicrosoft.com', status: 'error', installed: '1.8.1', deployed: '2025-07-05' },
          { client: 'Cloud Technologies', tenant: 'cloudtechnologies.onmicrosoft.com', status: 'in-progress', installed: '1.8.1', deployed: '2025-07-16' },
          { client: 'Contoso Ltd.', tenant: 'contoso.onmicrosoft.com', status: 'error', installed: '1.8.0', deployed: '2025-07-01' },
          { client: 'Crest Corp', tenant: 'crestcorp.onmicrosoft.com', status: 'up-to-date', installed: '1.8.2', deployed: '2025-07-10' },
          { client: 'Delta Airlines', tenant: 'delta.onmicrosoft.com', status: 'outdated', installed: '1.8.0', deployed: '2025-05-10' },
        ]
      }
    }
  },
  'translator': {
    name: 'Mozzaik365 - Translator',
    versions: {
      '1.1.0': {
        releaseDate: '2025-07-10',
        deployments: [
          { client: 'Acme Corporation', tenant: 'acme.onmicrosoft.com', status: 'up-to-date', installed: '1.1.0', deployed: '2025-07-11' },
          { client: 'Beta Technologies', tenant: 'betatechnologies.onmicrosoft.com', status: 'error', installed: '1.0.0', deployed: '2025-07-08' },
        ]
      }
    }
  }
};

type Status = 'up-to-date' | 'error' | 'outdated' | 'in-progress';

interface Deployment {
  client: string;
  tenant: string;
  status: Status;
  installed: string;
  deployed: string;
}

const StatusBadge = ({ status }: { status: Status }) => {
  const styles = {
    'up-to-date': 'bg-green-100 text-green-800',
    'error': 'bg-red-100 text-red-800',
    'outdated': 'bg-amber-100 text-amber-800',
    'in-progress': 'bg-blue-100 text-blue-800'
  };

  const text = {
    'up-to-date': 'Up-to-date',
    'error': 'Error',
    'outdated': 'Outdated',
    'in-progress': 'In Progress'
  };

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${styles[status]}`}>
      {text[status]}
    </span>
  );
};

export default function ReleaseStatus() {
  const [selectedPackage, setSelectedPackage] = useState('newsletter');
  const [selectedVersion, setSelectedVersion] = useState('1.8.2');
  const [currentFilter, setCurrentFilter] = useState<Status | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const packages = Object.keys(mockData);
  const versions = selectedPackage ? Object.keys(mockData[selectedPackage as keyof typeof mockData].versions) : [];
  const deployments: Deployment[] = selectedPackage && selectedVersion 
    ? (mockData[selectedPackage as keyof typeof mockData].versions as any)[selectedVersion]?.deployments || []
    : [];

  const stats = deployments.reduce((acc: Record<Status, number>, d: Deployment) => {
    acc[d.status] = (acc[d.status] || 0) + 1;
    return acc;
  }, {} as Record<Status, number>);

  const filteredDeployments = deployments.filter((d: Deployment) => {
    const matchesFilter = currentFilter === 'all' || d.status === currentFilter;
    const matchesSearch = searchQuery === '' || 
      d.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.tenant.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-amber-400 rounded-md flex items-center justify-center font-bold text-white text-lg">M</div>
              </div>
              <h1 className="text-xl font-semibold text-slate-800">Deployment Center</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="mb-8">
            <Link href="/" className="inline-flex items-center text-sm font-medium text-slate-600 hover:text-blue-600 mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Client Dashboard
            </Link>
            <div className="md:flex md:items-center md:justify-between">
              <h2 className="text-2xl font-bold leading-7 text-slate-900 sm:text-3xl sm:truncate">Release Status</h2>
              <div className="mt-4 flex flex-col space-y-2 md:flex-row md:space-y-0 md:space-x-2 md:mt-0 md:ml-4">
                {/* Package Selector */}
                <div className="relative">
                  <Package className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 pointer-events-none" />
                  <select
                    value={selectedPackage}
                    onChange={(e) => {
                      setSelectedPackage(e.target.value);
                      const newVersions = Object.keys(mockData[e.target.value as keyof typeof mockData].versions);
                      setSelectedVersion(newVersions[0]);
                    }}
                    className="w-full md:w-auto pl-10 pr-4 py-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-sm appearance-none"
                  >
                    {packages.map(pkg => (
                      <option key={pkg} value={pkg}>
                        {mockData[pkg as keyof typeof mockData].name}
                      </option>
                    ))}
                  </select>
                </div>
                {/* Version Selector */}
                <div className="relative">
                  <GitBranch className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 pointer-events-none" />
                  <select
                    value={selectedVersion}
                    onChange={(e) => setSelectedVersion(e.target.value)}
                    className="w-full md:w-auto pl-10 pr-4 py-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-sm appearance-none"
                  >
                    {versions.map((ver: string) => (
                      <option key={ver} value={ver}>
                        v{ver} (Released: {(mockData[selectedPackage as keyof typeof mockData].versions as any)[ver].releaseDate})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Summary Stats */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center">
                      <CheckCircle2 className="h-5 w-5 text-green-600" />
                    </div>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-slate-500 truncate">Up-to-date</dt>
                      <dd className="text-2xl font-bold text-slate-900">{stats['up-to-date'] || 0}</dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="h-8 w-8 rounded-full bg-red-100 flex items-center justify-center">
                      <XCircle className="h-5 w-5 text-red-600" />
                    </div>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-slate-500 truncate">Error</dt>
                      <dd className="text-2xl font-bold text-slate-900">{stats['error'] || 0}</dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="h-8 w-8 rounded-full bg-amber-100 flex items-center justify-center">
                      <AlertTriangle className="h-5 w-5 text-amber-600" />
                    </div>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-slate-500 truncate">Outdated</dt>
                      <dd className="text-2xl font-bold text-slate-900">{stats['outdated'] || 0}</dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                      <Loader2 className="h-5 w-5 text-blue-600 animate-spin" style={{ animationDuration: '2s' }} />
                    </div>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-slate-500 truncate">In Progress</dt>
                      <dd className="text-2xl font-bold text-slate-900">{stats['in-progress'] || 0}</dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Client Table Section */}
          <div className="bg-white shadow sm:rounded-lg">
            <div className="px-4 sm:px-6 py-4 border-b border-slate-200">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center border-b border-slate-200">
                  <nav className="-mb-px flex space-x-6" aria-label="Tabs">
                    <button
                      onClick={() => setCurrentFilter('all')}
                      className={`whitespace-nowrap py-3 px-1 text-sm ${currentFilter === 'all' ? 'border-b-2 border-blue-600 text-blue-900 font-semibold' : 'border-b-2 border-transparent text-slate-500'}`}
                    >
                      All
                    </button>
                    <button
                      onClick={() => setCurrentFilter('error')}
                      className={`whitespace-nowrap py-3 px-1 text-sm ${currentFilter === 'error' ? 'border-b-2 border-blue-600 text-blue-900 font-semibold' : 'border-b-2 border-transparent text-slate-500'}`}
                    >
                      Error
                    </button>
                    <button
                      onClick={() => setCurrentFilter('outdated')}
                      className={`whitespace-nowrap py-3 px-1 text-sm ${currentFilter === 'outdated' ? 'border-b-2 border-blue-600 text-blue-900 font-semibold' : 'border-b-2 border-transparent text-slate-500'}`}
                    >
                      Outdated
                    </button>
                    <button
                      onClick={() => setCurrentFilter('in-progress')}
                      className={`whitespace-nowrap py-3 px-1 text-sm ${currentFilter === 'in-progress' ? 'border-b-2 border-blue-600 text-blue-900 font-semibold' : 'border-b-2 border-transparent text-slate-500'}`}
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
                      placeholder="Search clients..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-sm"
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
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Tenant ID</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Installed Version</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Last Deployed</th>
                      <th scope="col" className="relative px-6 py-3">
                        <span className="sr-only">View Details</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-slate-200">
                    {filteredDeployments.map((deployment: Deployment, idx: number) => (
                      <tr key={idx} className="hover:bg-slate-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-slate-900">{deployment.client}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-slate-500">{deployment.tenant}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <StatusBadge status={deployment.status} />
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{deployment.installed}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{deployment.deployed}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <a href="#" className="text-blue-600 hover:text-blue-900">View Details</a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
