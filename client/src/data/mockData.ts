import type { ClientWithSites, Contact, PackageError } from "@shared/schema";

export const contactRoles = [
  "Admin SharePoint", 
  "Admin Azure", 
  "Admin Sécurité", 
  "Réseau", 
  "Contact Client"
];

export const allProducts = [
  { 
    id: 'prod_webparts', 
    name: 'Mozzaik365 - WebParts', 
    description: 'Core package of all webparts for a modern SharePoint experience.' 
  },
  { 
    id: 'prod_newsletter', 
    name: 'Mozzaik365 - Newsletter', 
    description: 'Create and distribute engaging newsletters within your organization.' 
  },
  { 
    id: 'prod_translator', 
    name: 'Mozzaik365 - Translator', 
    description: 'Real-time content translation for multilingual sites.' 
  },
  { 
    id: 'prod_analytics', 
    name: 'Mozzaik365 - Analytics', 
    description: 'Advanced analytics dashboard for site usage and user engagement.' 
  },
];

export const initialClientsData: ClientWithSites[] = [
  {
    id: '1',
    name: 'Contoso Ltd.',
    tenantId: 'contoso.onmicrosoft.com',
    licensedProducts: ['prod_webparts', 'prod_newsletter', 'prod_translator'],
    contacts: [
      { id: 1, name: 'Admin Contact', email: 'admin@contoso.com', role: 'Admin SharePoint' },
      { id: 2, name: 'Billing Contact', email: 'billing@contoso.com', role: 'Contact Client' },
    ],
    config: {
      tenantName: 'contoso',
      isActive: true,
    },
    isActive: true,
    createdAt: new Date('2024-01-01'),
    sites: [
      {
        id: '101',
        clientId: '1',
        name: 'Main Intranet',
        url: 'https://contoso.sharepoint.com/sites/intranet',
        createdAt: new Date('2024-01-01'),
        packages: [
          { 
            id: '1001', 
            siteId: '101',
            name: 'mozzaik365-webparts', 
            title: 'Mozzaik365 - WebParts', 
            installedVersion: '2.5.1', 
            latestVersion: '2.6.0', 
            status: 'error', 
            lastDeployed: new Date('2025-07-09T14:20:00Z'), 
            error: { 
              code: 'E_PERM_DENIED', 
              message: 'API permission "Sites.FullControl.All" has not been granted by the administrator.', 
              resolution: 'Please ask the client\'s SharePoint administrator to approve the pending API permissions in the SharePoint Admin Center.' 
            },
            createdAt: new Date('2024-01-01')
          },
          { 
            id: '1002', 
            siteId: '101',
            name: 'mozzaik365-newsletter', 
            title: 'Mozzaik365 - Newsletter', 
            installedVersion: '1.8.2', 
            latestVersion: '1.8.2', 
            status: 'success', 
            lastDeployed: new Date('2025-06-28T10:05:00Z'), 
            error: null,
            createdAt: new Date('2024-01-01')
          },
          { 
            id: '1003', 
            siteId: '101',
            name: 'mozzaik365-translator', 
            title: 'Mozzaik365 - Translator', 
            installedVersion: '1.1.0', 
            latestVersion: '1.1.0', 
            status: 'success', 
            lastDeployed: new Date('2025-06-28T10:05:00Z'), 
            error: null,
            createdAt: new Date('2024-01-01')
          },
        ]
      },
      {
        id: '102',
        clientId: '1',
        name: 'HR Department Site',
        url: 'https://contoso.sharepoint.com/sites/hr',
        createdAt: new Date('2024-01-01'),
        packages: [
          { 
            id: '1004', 
            siteId: '102',
            name: 'mozzaik365-webparts', 
            title: 'Mozzaik365 - WebParts', 
            installedVersion: '2.6.0', 
            latestVersion: '2.6.0', 
            status: 'success', 
            lastDeployed: new Date('2025-07-10T09:15:00Z'), 
            error: null,
            createdAt: new Date('2024-01-01')
          },
        ]
      }
    ]
  },
  {
    id: '2',
    name: 'Nuvia Inc.',
    tenantId: 'nuvia.onmicrosoft.com',
    licensedProducts: ['prod_webparts', 'prod_newsletter'],
    contacts: [
      { id: 1, name: 'Jane Doe', email: 'jane.d@nuvia.com', role: 'Admin Azure' },
    ],
    config: {
      tenantName: 'nuvia',
      isActive: true,
    },
    isActive: true,
    createdAt: new Date('2024-01-02'),
    sites: [
      {
        id: '201',
        clientId: '2',
        name: 'Global App Catalog',
        url: 'https://nuvia.sharepoint.com/sites/appcatalog',
        createdAt: new Date('2024-01-02'),
        packages: [
          { 
            id: '2001', 
            siteId: '201',
            name: 'mozzaik365-webparts', 
            title: 'Mozzaik365 - WebParts', 
            installedVersion: '2.5.1', 
            latestVersion: '2.6.0', 
            status: 'in-progress', 
            lastDeployed: new Date('2025-07-10T16:15:00Z'), 
            error: null,
            createdAt: new Date('2024-01-02')
          },
          { 
            id: '2002', 
            siteId: '201',
            name: 'mozzaik365-newsletter', 
            title: 'Mozzaik365 - Newsletter', 
            installedVersion: '1.8.1', 
            latestVersion: '1.8.2', 
            status: 'queued', 
            lastDeployed: new Date('2025-06-20T11:00:00Z'), 
            error: null,
            createdAt: new Date('2024-01-02')
          },
        ]
      }
    ]
  },
  {
    id: '3',
    name: 'Lapointe Group',
    tenantId: 'lapointe.onmicrosoft.com',
    licensedProducts: ['prod_webparts', 'prod_newsletter'],
    contacts: [
      { id: 1, name: 'Pierre Martin', email: 'pmartin@lapointe.fr', role: 'Admin SharePoint' },
    ],
    config: {
      tenantName: 'lapointe',
      isActive: true,
    },
    isActive: true,
    createdAt: new Date('2024-01-03'),
    sites: [
      {
        id: '301',
        clientId: '3',
        name: 'Corporate App Catalog',
        url: 'https://lapointe.sharepoint.com/sites/appcatalog',
        createdAt: new Date('2024-01-03'),
        packages: [
          { 
            id: '3001', 
            siteId: '301',
            name: 'mozzaik365-webparts', 
            title: 'Mozzaik365 - WebParts', 
            installedVersion: '2.6.0', 
            latestVersion: '2.6.0', 
            status: 'success', 
            lastDeployed: new Date('2025-07-10T09:15:00Z'), 
            error: null,
            createdAt: new Date('2024-01-03')
          },
          { 
            id: '3002', 
            siteId: '301',
            name: 'mozzaik365-newsletter', 
            title: 'Mozzaik365 - Newsletter', 
            installedVersion: '1.8.2', 
            latestVersion: '1.8.2', 
            status: 'success', 
            lastDeployed: new Date('2025-07-10T09:15:00Z'), 
            error: null,
            createdAt: new Date('2024-01-03')
          },
        ]
      }
    ]
  },
  {
    id: '4',
    name: 'Bouygues TF1',
    tenantId: 'tf1.onmicrosoft.com',
    licensedProducts: ['prod_webparts', 'prod_newsletter'],
    contacts: [
      { id: 1, name: 'Support Desk', email: 'support@tf1.fr', role: 'Contact Client' },
    ],
    config: {
      tenantName: 'tf1',
      isActive: false,
    },
    isActive: false,
    createdAt: new Date('2024-01-04'),
    sites: [
      {
        id: '401',
        clientId: '4',
        name: 'Main App Catalog',
        url: 'https://tf1.sharepoint.com/sites/appcatalog',
        createdAt: new Date('2024-01-04'),
        packages: [
          { 
            id: '4001', 
            siteId: '401',
            name: 'mozzaik365-webparts', 
            title: 'Mozzaik365 - WebParts', 
            installedVersion: '1.2.0', 
            latestVersion: '2.6.0', 
            status: 'outdated', 
            lastDeployed: new Date('2023-01-15T12:00:00Z'), 
            error: { 
              code: 'E_CLIENT_UNREACHABLE', 
              message: 'Failed to connect to client tenant. The configured credentials may have expired or been revoked.', 
              resolution: 'Please contact the client to re-validate the application credentials.' 
            },
            createdAt: new Date('2024-01-04')
          },
          { 
            id: '4002', 
            siteId: '401',
            name: 'mozzaik365-newsletter', 
            title: 'Mozzaik365 - Newsletter', 
            installedVersion: '1.1.0', 
            latestVersion: '1.8.2', 
            status: 'outdated', 
            lastDeployed: new Date('2023-01-15T12:00:00Z'), 
            error: null,
            createdAt: new Date('2024-01-04')
          },
        ]
      }
    ]
  },
];
