const TICKET_STORAGE_KEY = 'itservicepro.tickets.v1';
const NOTIFICATION_STORAGE_KEY = 'itservicepro.notifications.v1';
const MAX_SAVED_NOTIFICATIONS = 50;
const THEME_STORAGE_KEY = 'itservicepro.theme.v1';
const TICKET_PRIORITIES = ['Critical', 'High', 'Medium', 'Low', 'Informational'];
const TICKET_STATUSES = ['Open', 'In Progress', 'On Hold', 'Resolved', 'Closed'];
const DEMO_ROLES = ['Admin', 'Technician', 'Client'];
const DEMO_SESSION_STORAGE_KEY = 'itservicepro.demoSession.v1';
const DEMO_ACCOUNTS = {
  Admin: { email: 'admin@itservicepro.example', name: 'Demo Admin' },
  Technician: { email: 'technician@itservicepro.example', name: 'Demo Technician' },
  Client: { email: 'client@itservicepro.example', name: 'Demo Client' }
};
const ROLE_MODULE_ACCESS = {
  Guest: ['dashboard', 'services', 'knowledge', 'account'],
  Public: ['dashboard', 'services', 'knowledge', 'account'],
  Admin: ['dashboard', 'services', 'tickets', 'requests', 'assets', 'clients', 'knowledge', 'reports', 'account'],
  Technician: ['dashboard', 'services', 'tickets', 'requests', 'assets', 'knowledge', 'account'],
  Client: ['dashboard', 'services', 'tickets', 'requests', 'knowledge', 'account']
};
const TICKET_CATEGORIES = [
  'Desktop Support',
  'Network Services',
  'Cloud Services',
  'Cybersecurity',
  'Mobile Device Management',
  'Data Backup & Recovery',
  'Other / Unclassified'
];
const SERVICE_REQUEST_STORAGE_KEY = 'itservicepro.serviceRequests.v1';
const CLIENT_STORAGE_KEY = 'itservicepro.clients.v1';
const ASSET_STORAGE_KEY = 'itservicepro.assets.v1';
const ASSET_TYPES = ['Hardware', 'Software'];
const ASSET_STATUSES = ['In Use', 'In Stock', 'Under Maintenance', 'Retired'];
const ASSET_ASSIGNEE_TYPES = ['Client', 'Employee'];
const WARRANTY_WARNING_DAYS = 30;
const SERVICE_REQUEST_STATUSES = [
  'Submitted',
  'In Review',
  'Approved',
  'In Progress',
  'Fulfilled',
  'Rejected'
];

const DEFAULT_CLIENTS = [
  {
    id: 'demo-client-north',
    name: 'Demo Client North',
    company: 'Northstar Demo Group',
    email: 'helpdesk@northstar.example.test',
    phone: '+1 (555) 010-0101',
    address: '100 Demo Avenue, Example City',
    isArchived: false
  },
  {
    id: 'demo-client-west',
    name: 'Demo Client West',
    company: 'Westfield Sample Works',
    email: 'support@westfield.example.test',
    phone: '+1 (555) 010-0102',
    address: '200 Sample Street, Example City',
    isArchived: false
  },
  {
    id: 'demo-client-central',
    name: 'Demo Client Central',
    company: 'Central Demo Services',
    email: 'it@centraldemo.example.test',
    phone: '+1 (555) 010-0103',
    address: '300 Fictional Road, Example City',
    isArchived: false
  }
];

const DEMO_EMPLOYEES = [
  { id: 'employee-riley-chen', name: 'Riley Chen' },
  { id: 'employee-jordan-lee', name: 'Jordan Lee' },
  { id: 'employee-morgan-patel', name: 'Morgan Patel' }
];
const DEMO_TECHNICIANS = DEMO_EMPLOYEES.map((employee) => employee.name);
const SLA_RESPONSE_TARGET_STORAGE_KEY = 'itservicepro.sampleSlaTargets.v1';
const DEFAULT_SLA_RESPONSE_TARGETS = {
  Critical: 1,
  High: 4,
  Medium: 8,
  Low: 24,
  Informational: 72
};
let slaSettingsNotice = '';
let slaSettingsFeedback = '';
let slaSettingsFeedbackType = 'success';
let slaResponseTargets = loadSlaResponseTargets();
let clientStorageNotice = '';
let clientFeedback = { message: '', type: 'success' };
let clients = loadClients();
let activeClientDetailsId = null;

const DEFAULT_ASSETS = [
  {
    assetId: 'AST-1001',
    assetName: 'Demo Laptop 01',
    assetType: 'Hardware',
    serialNumber: 'HW-DEMO-001',
    assignedToType: 'Client',
    assignedToId: 'demo-client-north',
    status: 'In Use',
    purchaseDate: '2024-06-15',
    warrantyEndDate: '2027-06-15'
  },
  {
    assetId: 'AST-1002',
    assetName: 'Demo Display 02',
    assetType: 'Hardware',
    serialNumber: 'HW-DEMO-002',
    assignedToType: 'Employee',
    assignedToId: 'employee-jordan-lee',
    status: 'In Use',
    purchaseDate: '2023-10-01',
    warrantyEndDate: '2026-10-01'
  },
  {
    assetId: 'AST-1003',
    assetName: 'Demo Router 03',
    assetType: 'Hardware',
    serialNumber: 'HW-DEMO-003',
    assignedToType: 'Client',
    assignedToId: 'demo-client-central',
    status: 'Under Maintenance',
    purchaseDate: '2025-03-10',
    warrantyEndDate: '2027-03-10'
  },
  {
    assetId: 'AST-1004',
    assetName: 'Demo Keyboard 04',
    assetType: 'Hardware',
    serialNumber: 'HW-DEMO-004',
    assignedToType: 'Client',
    assignedToId: 'demo-client-west',
    status: 'In Stock',
    purchaseDate: '2026-02-20',
    warrantyEndDate: '2027-02-20'
  },
  {
    assetId: 'AST-2001',
    assetName: 'Demo Office Suite License 1',
    assetType: 'Software',
    serialNumber: 'LIC-DEMO-001',
    assignedToType: 'Employee',
    assignedToId: 'employee-riley-chen',
    status: 'In Use',
    purchaseDate: '2025-01-01',
    warrantyEndDate: '2026-12-20'
  },
  {
    assetId: 'AST-2002',
    assetName: 'Demo Endpoint Protection License',
    assetType: 'Software',
    serialNumber: 'LIC-DEMO-002',
    assignedToType: 'Client',
    assignedToId: 'demo-client-north',
    status: 'In Use',
    purchaseDate: '2025-06-01',
    warrantyEndDate: null
  }
];

const knowledgeArticles = [
  {
    id: 'KB-1001',
    title: 'Troubleshooting a Slow or Unavailable Network',
    category: 'Network Troubleshooting',
    summary: 'A safe checklist for checking a demo workstation before contacting IT.',
    content: `Start with the simple checks. Confirm Wi-Fi is enabled or the network cable is firmly connected, and check whether other approved devices can connect. Note any error message and when the problem began.\n\nRestart the workstation if you have saved your work. Do not restart shared network equipment unless your IT team has approved it. Use the operating system's built-in network troubleshooter where available.\n\nIf the connection is still unavailable, contact IT with the device name, approximate location, connection type, error message, and the checks you already tried. Never bypass access controls or connect to an unknown network to work around an outage.`,
    author: 'ITServicePro Support Team',
    date: '2026-11-18',
    viewCount: 128
  },
  {
    id: 'KB-1002',
    title: 'Password Safety: Everyday Habits',
    category: 'Account Security',
    summary: 'Keep demo and work accounts safer with unique passwords and approved sign-in tools.',
    content: `Use a unique, long passphrase for each work account. Do not reuse a work password on personal sites, and never share it with another person or enter it after following an unexpected sign-in link.\n\nUse your organization's approved password manager and multi-factor authentication when available. Check the address of a sign-in page before entering credentials, and report unexpected prompts to IT.\n\nIf you think a password may have been exposed, change it using the official sign-in page and contact your support team. Do not send passwords or recovery codes in email or chat.`,
    author: 'ITServicePro Support Team',
    date: '2026-11-20',
    viewCount: 94
  },
  {
    id: 'KB-1003',
    title: 'Installing Software from the Approved Catalog',
    category: 'Software Help',
    summary: 'Use the approved service catalog and request assistance if an installation needs elevated access.',
    content: `Before installing software, check the approved service catalog or ask your IT team whether the application and version are supported. Save your work and close open applications before starting an installation.\n\nUse the official company catalog or the software publisher's verified channel. Follow the prompts and review requested permissions. Do not disable security tools or use another person's administrator account to get around an installation restriction.\n\nIf the installer requests access you do not have, or the software is missing from the catalog, submit a service request with the application name, version, device ID, and business purpose.`,
    author: 'ITServicePro Support Team',
    date: '2026-11-22',
    viewCount: 76
  },
  {
    id: 'KB-1004',
    title: 'A Simple, Reliable Data Backup Routine',
    category: 'Data Protection',
    summary: 'Store important demo work in approved locations and check that backups can be restored.',
    content: `Save work to your organization's approved storage location so it can be included in managed backups. Follow your team's retention and classification rules, and avoid moving work files to personal email, USB drives, or consumer cloud accounts.\n\nUse the backup schedule provided by IT. For important work, ask whether version history or a second approved copy is available. A backup is only useful if it can be restored, so follow the documented restore process or ask IT to help test it.\n\nIf a file is missing, avoid saving new files over the affected location. Contact IT with the file name, last known location, and approximate time it was available.`,
    author: 'ITServicePro Support Team',
    date: '2026-11-24',
    viewCount: 113
  },
  {
    id: 'KB-1005',
    title: 'FAQ: What should I include in an IT support request?',
    category: 'FAQ',
    summary: 'A few details help the support team understand and reproduce a problem.',
    content: `Include the affected device or service, what you expected to happen, what happened instead, and when the issue started. Add the exact error text if it is safe to share.\n\nMention the troubleshooting steps you have already tried and whether other users are affected. Do not include passwords, recovery codes, payment details, or other sensitive information in a request.`,
    author: 'ITServicePro Support Team',
    date: '2026-11-26',
    viewCount: 61
  },
  {
    id: 'KB-1006',
    title: 'FAQ: How do I request help restoring a file?',
    category: 'FAQ',
    summary: 'Find out what to check before asking IT to help recover a file from an approved backup.',
    content: `First, check the approved storage location and its recycle bin or version history if your organization provides those features. Avoid saving a replacement over the file until you have checked whether an earlier version is available.\n\nIf you still need help, submit a request with the file name, original folder, approximate last-known-good date, and the device or shared location involved. IT can confirm which recovery options are available under your organization's retention policy.`,
    author: 'ITServicePro Support Team',
    date: '2026-11-28',
    viewCount: 48
  },
  {
    id: 'KB-1007',
    title: 'Self-Service Password Reset & Account Recovery',
    category: 'Account Security',
    summary: 'Step-by-step instructions for securely resetting your credentials and recovering account access.',
    content: `If you are locked out of your account or forgot your password, follow these self-service steps before opening an urgent ticket:\n\n1. Navigate to the organization identity portal and click 'Forgot Password'.\n2. Enter your registered email address and complete the multi-factor authentication prompt on your authenticator device.\n3. Follow the one-time verification link sent to your alternate recovery method.\n4. Create a new strong passphrase of at least 14 characters that does not include your name or sequential numbers.\n\nIf you do not have access to your registered authenticator or phone, contact the IT Service Desk directly for identity verification and temporary access pass issuance.`,
    author: 'ITServicePro Security Team',
    date: '2026-11-29',
    viewCount: 142
  },
  {
    id: 'KB-1008',
    title: 'Enterprise Account Access & Multi-Factor Authentication (MFA)',
    category: 'Account Security',
    summary: 'Best practices for setting up authenticator apps, security keys, and troubleshooting sign-in prompts.',
    content: `Multi-Factor Authentication (MFA) protects organizational systems against credential theft. All employees and authorized contractors must maintain at least two approved authentication methods.\n\nRecommended methods:\n- Authenticator app with number matching (preferred)\n- FIDO2 / WebAuthn physical security keys\n\nAvoid SMS-based codes when an authenticator app is supported. If you receive an unexpected MFA push notification when you are not actively signing in, tap 'Deny' immediately and notify the IT security team.`,
    author: 'ITServicePro Security Team',
    date: '2026-11-30',
    viewCount: 185
  },
  {
    id: 'KB-1009',
    title: 'Hardware & Peripheral Troubleshooting: Monitors, Docks, and Keyboards',
    category: 'Hardware Help',
    summary: 'Resolving display connectivity, USB-C docking station issues, and external peripheral malfunctions.',
    content: `Before requesting replacement hardware, perform this basic hardware cycle:\n\n1. Disconnect the USB-C / Thunderbolt docking cable from your laptop.\n2. Unplug power from the dock for 15 seconds, then plug power back in.\n3. Verify monitor cables (DisplayPort / HDMI) are firmly seated in both the monitor and the dock.\n4. Reconnect the dock cable to the primary Thunderbolt port on your laptop.\n5. Check OS Display Settings to detect external displays.\n\nIf peripherals remain unresponsive after reseating connections, verify driver updates in your company management portal or submit a support ticket with the dock model and serial number.`,
    author: 'ITServicePro Support Team',
    date: '2026-12-01',
    viewCount: 110
  }
];

const DEFAULT_TICKETS = [
  {
    id: 'TKT-1042',
    title: 'Unable to connect to the office network',
    description: 'The demo workstation cannot connect to the office network.',
    clientId: 'demo-client-north',
    category: 'Network Services',
    priority: 'High',
    status: 'Open',
    assignedTechnician: 'Riley Chen',
    createdAt: '2026-11-30',
    resolvedAt: null
  },
  {
    id: 'TKT-1041',
    title: 'Request access to the project workspace',
    description: 'A team member needs access to a shared project workspace.',
    clientId: 'demo-client-west',
    category: 'Cloud Services',
    priority: 'Medium',
    status: 'In Progress',
    assignedTechnician: 'Jordan Lee',
    createdAt: '2026-11-29',
    resolvedAt: null
  },
  {
    id: 'TKT-1040',
    title: 'Laptop setup for a new team member',
    description: 'Prepare a demo laptop with the standard development tools.',
    clientId: 'demo-client-central',
    category: 'Desktop Support',
    priority: 'Low',
    status: 'Resolved',
    assignedTechnician: 'Morgan Patel',
    createdAt: '2026-11-28',
    resolvedAt: '2026-11-29'
  },
  {
    id: 'TKT-1039',
    title: 'Email client keeps asking for a password',
    description: 'The demo email client repeatedly asks the user to sign in.',
    clientId: 'demo-client-north',
    category: 'Cybersecurity',
    priority: 'Critical',
    status: 'Open',
    assignedTechnician: 'Riley Chen',
    createdAt: '2026-11-27',
    resolvedAt: null
  },
  {
    id: 'TKT-1038',
    title: 'Install approved design software',
    description: 'Install the approved design application on a demo workstation.',
    clientId: 'demo-client-west',
    category: 'Desktop Support',
    priority: 'Informational',
    status: 'Resolved',
    assignedTechnician: 'Jordan Lee',
    createdAt: '2026-11-26',
    resolvedAt: '2026-11-27'
  }
];

const DEMO_SATISFACTION_RATINGS = [
  { rating: 5 },
  { rating: 4 },
  { rating: 5 },
  { rating: 4 },
  { rating: 3 },
  { rating: 5 },
  { rating: 4 },
  { rating: 2 }
];

let ticketPersistenceNotice = '';
let ticketFeedback = { message: '', type: 'success' };
let tickets = loadTickets();
let activeTicketDetailsId = null;
let appInitialized = false;
let appliedReportDateFilter = { startDate: '', endDate: '' };
let demoSessionStorageNotice = '';
let currentUnauthenticatedRole = 'Guest';
let currentDemoSession = loadDemoSession();
let notificationStorageNotice = '';
let notifications = loadNotifications();
let themePreferenceNotice = '';
let currentTheme = loadThemePreference();

const services = [
  {
    id: 'service-desktop-setup',
    name: 'Workstation Setup & Troubleshooting',
    description: 'Setup and troubleshooting help for fictional desktop and laptop devices.',
    category: 'Desktop Support',
    price: 45,
    priceUnit: 'per hour',
    slaResponseTime: 'Within 4 business hours',
    active: true
  },
  {
    id: 'service-os-recovery',
    name: 'Operating System Recovery',
    description: 'Guided recovery and configuration support for a demo workstation.',
    category: 'Desktop Support',
    price: 85,
    priceUnit: 'per session',
    slaResponseTime: 'Within 1 business day',
    active: true
  },
  {
    id: 'service-software-install',
    name: 'Software Installation',
    description: 'Installation guidance for approved applications on demo devices.',
    category: 'Desktop Support',
    price: 30,
    priceUnit: 'per device',
    slaResponseTime: 'Within 4 business hours',
    active: true
  },
  {
    id: 'service-hardware-setup',
    name: 'Hardware Setup',
    description: 'Setup assistance for demo computers, monitors, and peripherals.',
    category: 'Desktop Support',
    price: 55,
    priceUnit: 'per setup',
    slaResponseTime: 'Within 1 business day',
    active: true
  },
  {
    id: 'service-network-connectivity',
    name: 'Network Connectivity Support',
    description: 'Help diagnosing common wired and wireless connectivity issues.',
    category: 'Network Services',
    price: 65,
    priceUnit: 'per hour',
    slaResponseTime: 'Within 2 business hours',
    active: true
  },
  {
    id: 'service-network-access',
    name: 'Network Access Provisioning',
    description: 'Request access to an approved demo network or shared resource.',
    category: 'Network Services',
    price: 40,
    priceUnit: 'per request',
    slaResponseTime: 'Within 4 business hours',
    active: true
  },
  {
    id: 'service-wifi-setup',
    name: 'Secure Wi-Fi Setup',
    description: 'Configuration support for a fictional small-office wireless network.',
    category: 'Network Services',
    price: 120,
    priceUnit: 'per setup',
    slaResponseTime: 'Within 1 business day',
    active: true
  },
  {
    id: 'service-cloud-workspace',
    name: 'Cloud Workspace Provisioning',
    description: 'Provisioning guidance for demo cloud workspaces and user access.',
    category: 'Cloud Services',
    price: 25,
    priceUnit: 'per user / month',
    slaResponseTime: 'Within 4 business hours',
    active: true
  },
  {
    id: 'service-cloud-optimization',
    name: 'Cloud Storage Optimization',
    description: 'A review of fictional cloud storage usage and organization.',
    category: 'Cloud Services',
    price: 90,
    priceUnit: 'per review',
    slaResponseTime: 'Within 1 business day',
    active: false
  },
  {
    id: 'service-security-health-check',
    name: 'Security Health Check',
    description: 'A basic security configuration review for a demo environment.',
    category: 'Cybersecurity',
    price: 150,
    priceUnit: 'per assessment',
    slaResponseTime: 'Within 2 business hours',
    active: true
  },
  {
    id: 'service-endpoint-review',
    name: 'Endpoint Threat Review',
    description: 'Review of fictional endpoint alerts and recommended next steps.',
    category: 'Cybersecurity',
    price: 95,
    priceUnit: 'per device',
    slaResponseTime: 'Within 1 business hour',
    active: true
  },
  {
    id: 'service-mobile-enrollment',
    name: 'Mobile Device Enrollment',
    description: 'Enrollment guidance for demo phones and tablets.',
    category: 'Mobile Device Management',
    price: 20,
    priceUnit: 'per device',
    slaResponseTime: 'Within 1 business day',
    active: true
  },
  {
    id: 'service-mobile-policy',
    name: 'Mobile Policy Support',
    description: 'Help reviewing mobile device settings and sample access policies.',
    category: 'Mobile Device Management',
    price: 40,
    priceUnit: 'per hour',
    slaResponseTime: 'Within 4 business hours',
    active: false
  },
  {
    id: 'service-backup-planning',
    name: 'Backup Plan Setup',
    description: 'Planning support for a fictional data backup schedule.',
    category: 'Data Backup & Recovery',
    price: 60,
    priceUnit: 'per month',
    slaResponseTime: 'Within 1 business day',
    active: true
  },
  {
    id: 'service-file-recovery',
    name: 'File Recovery Assistance',
    description: 'Guidance for recovering files from a demo backup set.',
    category: 'Data Backup & Recovery',
    price: 110,
    priceUnit: 'per incident',
    slaResponseTime: 'Within 2 business hours',
    active: true
  }
];

let serviceRequestStorageNotice = '';
let serviceRequestFeedback = '';
const DEFAULT_SERVICE_REQUESTS = [
  {
    id: 'SR-1001',
    serviceId: 'service-desktop-setup',
    clientId: 'demo-client-north',
    description: 'Workstation provisioning for incoming developer with standard toolset and VPN client.',
    priority: 'High',
    status: 'In Review',
    requestDate: '2026-11-28',
    neededBy: '2026-12-05'
  },
  {
    id: 'SR-1002',
    serviceId: 'service-cloud-workspace',
    clientId: 'demo-client-west',
    description: 'Cloud workspace configuration and storage quota increase for finance team.',
    priority: 'Medium',
    status: 'Approved',
    requestDate: '2026-11-29',
    neededBy: '2026-12-08'
  },
  {
    id: 'SR-1003',
    serviceId: 'service-security-health-check',
    clientId: 'demo-client-central',
    description: 'Quarterly cybersecurity assessment and perimeter access credential review.',
    priority: 'Critical',
    status: 'In Progress',
    requestDate: '2026-11-30',
    neededBy: '2026-12-02'
  },
  {
    id: 'SR-1004',
    serviceId: 'service-wifi-setup',
    clientId: 'demo-client-north',
    description: 'Conference room Wi-Fi access point deployment and guest portal configuration.',
    priority: 'Low',
    status: 'Fulfilled',
    requestDate: '2026-11-25',
    neededBy: '2026-11-27'
  }
];

let serviceRequests = loadServiceRequests();
let activeServiceRequestId = null;
let selectedServiceDetailsId = null;
let assetStorageNotice = '';
let assetFeedback = { message: '', type: 'success' };
let assets = loadAssets();

const recentActivity = [
  { description: 'TKT-1042 was opened for a network connection issue.', occurredAt: '2026-11-30' },
  { description: 'TKT-1041 was assigned to Jordan Lee.', occurredAt: '2026-11-29' },
  { description: 'TKT-1040 was marked as resolved.', occurredAt: '2026-11-28' }
];

function createDefaultTickets() {
  return DEFAULT_TICKETS.map((ticket) => ({ ...ticket }));
}

function isValidIsoDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const [year, month, day] = value.split('-').map(Number);
  const parsedDate = new Date(Date.UTC(year, month - 1, day));
  return parsedDate.getUTCFullYear() === year
    && parsedDate.getUTCMonth() === month - 1
    && parsedDate.getUTCDate() === day;
}

function isValidIsoTimestamp(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}T/.test(value)) {
    return false;
  }

  const parsedTime = Date.parse(value);
  return Number.isFinite(parsedTime) && new Date(parsedTime).toISOString() === value;
}

function createDefaultClients() {
  return DEFAULT_CLIENTS.map((client) => ({ ...client }));
}

function isValidClient(client) {
  if (!client || typeof client !== 'object' || Array.isArray(client)) {
    return false;
  }

  return typeof client.id === 'string'
    && /^[A-Za-z0-9][A-Za-z0-9-]{2,29}$/.test(client.id.trim())
    && typeof client.name === 'string'
    && client.name.trim().length >= 2
    && client.name.length <= 100
    && typeof client.company === 'string'
    && client.company.trim().length >= 2
    && client.company.length <= 100
    && typeof client.email === 'string'
    && client.email.length <= 254
    && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(client.email.trim())
    && typeof client.phone === 'string'
    && client.phone.trim().length >= 7
    && client.phone.length <= 30
    && typeof client.address === 'string'
    && client.address.trim().length >= 5
    && client.address.length <= 250
    && typeof client.isArchived === 'boolean';
}

function isValidClientList(value) {
  if (!Array.isArray(value)) {
    return false;
  }

  const clientIds = new Set();
  for (const client of value) {
    if (!isValidClient(client)) {
      return false;
    }

    const normalizedId = client.id.trim().toLowerCase();
    if (clientIds.has(normalizedId)) {
      return false;
    }
    clientIds.add(normalizedId);
  }

  return true;
}

function loadClients() {
  let savedData;

  try {
    savedData = window.localStorage.getItem(CLIENT_STORAGE_KEY);
  } catch (error) {
    clientStorageNotice = 'Browser storage is unavailable. Client changes may not remain after closing this page.';
    console.error('Could not read client data from localStorage.', error);
    return createDefaultClients();
  }

  if (savedData === null) {
    return createDefaultClients();
  }

  let parsedData;
  try {
    parsedData = JSON.parse(savedData);
  } catch (error) {
    clientStorageNotice = 'Saved client data could not be read. Fictional demo clients are shown instead.';
    console.error('Saved client data is not valid JSON.', error);
    return createDefaultClients();
  }

  if (!isValidClientList(parsedData)) {
    clientStorageNotice = 'Saved client data has an invalid format. Fictional demo clients are shown instead.';
    console.error('Saved client data did not match the expected client structure.');
    return createDefaultClients();
  }

  return parsedData.map((client) => ({ ...client }));
}

function saveClients() {
  try {
    window.localStorage.setItem(CLIENT_STORAGE_KEY, JSON.stringify(clients));
    clientStorageNotice = '';
    return true;
  } catch (error) {
    clientStorageNotice = 'Changes are visible now, but browser storage could not save clients.';
    console.error('Could not save client data to localStorage.', error);
    return false;
  }
}

function isValidTicket(ticket) {
  if (!ticket || typeof ticket !== 'object' || Array.isArray(ticket)) {
    return false;
  }

  if (
    typeof ticket.id !== 'string'
    || !/^TKT-\d+$/.test(ticket.id)
    || typeof ticket.title !== 'string'
    || ticket.title.trim().length === 0
    || ticket.title.length > 120
    || typeof ticket.description !== 'string'
    || ticket.description.trim().length === 0
    || ticket.description.length > 1200
    || typeof ticket.clientId !== 'string'
    || ticket.clientId.trim().length === 0
    || (ticket.category !== undefined && !TICKET_CATEGORIES.includes(ticket.category))
    || !TICKET_PRIORITIES.includes(ticket.priority)
    || !TICKET_STATUSES.includes(ticket.status)
    || typeof ticket.assignedTechnician !== 'string'
    || !isValidIsoDate(ticket.createdAt)
    || (ticket.createdAtTimestamp !== undefined && !isValidIsoTimestamp(ticket.createdAtTimestamp))
    || (
      ticket.firstRespondedAt !== undefined
      && ticket.firstRespondedAt !== null
      && !isValidIsoTimestamp(ticket.firstRespondedAt)
    )
  ) {
    return false;
  }

  if (ticket.status === 'Resolved') {
    return isValidIsoDate(ticket.resolvedAt);
  }

  return ticket.resolvedAt === null;
}

function isValidTicketList(value) {
  if (!Array.isArray(value)) {
    return false;
  }

  const ticketIds = new Set();
  for (const ticket of value) {
    if (!isValidTicket(ticket) || ticketIds.has(ticket.id)) {
      return false;
    }

    ticketIds.add(ticket.id);
  }

  return true;
}

function loadTickets() {
  let savedData;

  try {
    savedData = window.localStorage.getItem(TICKET_STORAGE_KEY);
  } catch (error) {
    ticketPersistenceNotice = 'Browser storage is unavailable. Tickets will only remain until this page is closed.';
    console.error('Could not read ticket data from localStorage.', error);
    return createDefaultTickets();
  }

  if (savedData === null) {
    return createDefaultTickets();
  }

  let parsedData;
  try {
    parsedData = JSON.parse(savedData);
  } catch (error) {
    ticketPersistenceNotice = 'Saved ticket data could not be read. Fictional demo tickets are shown instead.';
    console.error('Saved ticket data is not valid JSON.', error);
    return createDefaultTickets();
  }

  if (!isValidTicketList(parsedData)) {
    ticketPersistenceNotice = 'Saved ticket data has an invalid format. Fictional demo tickets are shown instead.';
    console.error('Saved ticket data did not match the expected ticket structure.');
    return createDefaultTickets();
  }

  return parsedData.map((ticket) => ({
    ...ticket,
    category: ticket.category || 'Other / Unclassified'
  }));
}

function saveTickets() {
  try {
    window.localStorage.setItem(TICKET_STORAGE_KEY, JSON.stringify(tickets));
    ticketPersistenceNotice = '';
    return true;
  } catch (error) {
    ticketPersistenceNotice = 'Changes are visible now, but browser storage could not save them.';
    console.error('Could not save ticket data to localStorage.', error);
    return false;
  }
}

function isValidNotification(notification) {
  return notification
    && typeof notification === 'object'
    && !Array.isArray(notification)
    && typeof notification.id === 'string'
    && notification.id.length <= 100
    && ['ticket-created', 'ticket-status'].includes(notification.type)
    && typeof notification.ticketId === 'string'
    && /^TKT-\d+$/.test(notification.ticketId)
    && typeof notification.message === 'string'
    && notification.message.length <= 240
    && isValidIsoTimestamp(notification.occurredAt)
    && typeof notification.read === 'boolean';
}

function loadNotifications() {
  let savedNotifications;
  try {
    savedNotifications = window.localStorage.getItem(NOTIFICATION_STORAGE_KEY);
  } catch (error) {
    notificationStorageNotice = 'Demo notifications cannot be saved because browser storage is unavailable.';
    console.error('Could not read demo notifications from localStorage.', error);
    return [];
  }

  if (savedNotifications === null) {
    return [];
  }

  try {
    const parsedNotifications = JSON.parse(savedNotifications);
    if (Array.isArray(parsedNotifications) && parsedNotifications.every(isValidNotification)) {
      return parsedNotifications.slice(0, MAX_SAVED_NOTIFICATIONS);
    }
  } catch (error) {
    console.error('Saved demo notifications are not valid JSON.', error);
  }

  notificationStorageNotice = 'Saved demo notifications were invalid and have been cleared from this view.';
  return [];
}

function saveNotifications() {
  try {
    window.localStorage.setItem(
      NOTIFICATION_STORAGE_KEY,
      JSON.stringify(notifications.slice(0, MAX_SAVED_NOTIFICATIONS))
    );
    notificationStorageNotice = '';
    return true;
  } catch (error) {
    notificationStorageNotice = 'Notifications are visible now, but browser storage could not save them.';
    console.error('Could not save demo notifications to localStorage.', error);
    return false;
  }
}

function addDemoNotification(type, ticketId, oldStatus = '', newStatus = '') {
  const message = type === 'ticket-created'
    ? `Ticket ${ticketId} was created.`
    : `Ticket ${ticketId} status changed from ${oldStatus} to ${newStatus}.`;
  notifications.unshift({
    id: `notification-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    type,
    ticketId,
    message,
    occurredAt: new Date().toISOString(),
    read: false
  });
  notifications = notifications.slice(0, MAX_SAVED_NOTIFICATIONS);
  saveNotifications();
}

function renderNotificationCenter() {
  const list = document.getElementById('notification-list');
  if (!list) {
    return;
  }

  const unreadCount = notifications.filter((notification) => !notification.read).length;
  const count = document.getElementById('notification-count');
  const button = document.getElementById('notification-button');
  count.textContent = String(unreadCount);
  count.setAttribute(
    'aria-label',
    `${unreadCount} unread ${unreadCount === 1 ? 'notification' : 'notifications'}`
  );
  button.setAttribute(
    'aria-label',
    `View notifications, ${unreadCount} unread`
  );
  document.getElementById('mark-all-notifications-read').disabled = unreadCount === 0;

  const storageNotice = document.getElementById('notification-storage-notice');
  storageNotice.textContent = notificationStorageNotice;
  storageNotice.hidden = !notificationStorageNotice;
  list.replaceChildren();

  if (notifications.length === 0) {
    list.append(createElement('li', 'notification-empty-state', 'No demo notifications yet.'));
    return;
  }

  notifications.forEach((notification) => {
    const item = createElement(
      'li',
      `notification-item${notification.read ? '' : ' notification-item--unread'}`
    );
    const message = createElement('p', 'notification-message', notification.message);
    const occurredAt = createElement('time', 'notification-time');
    occurredAt.dateTime = notification.occurredAt;
    occurredAt.textContent = new Intl.DateTimeFormat('en', {
      dateStyle: 'medium',
      timeStyle: 'short'
    }).format(new Date(notification.occurredAt));
    item.append(message, occurredAt);

    if (!notification.read) {
      const markRead = createElement('button', 'notification-mark-read', 'Mark read');
      markRead.type = 'button';
      markRead.dataset.notificationId = notification.id;
      markRead.setAttribute('aria-label', `Mark ${notification.ticketId} notification as read`);
      item.append(markRead);
    }
    list.append(item);
  });
}

function setNotificationPanelOpen(isOpen) {
  const panel = document.getElementById('notification-panel');
  const button = document.getElementById('notification-button');
  panel.hidden = !isOpen;
  button.setAttribute('aria-expanded', String(isOpen));
  if (isOpen) {
    renderNotificationCenter();
  }
}

function markNotificationRead(notificationId) {
  const notification = notifications.find((item) => item.id === notificationId);
  if (!notification || notification.read) {
    return;
  }

  notification.read = true;
  saveNotifications();
  renderNotificationCenter();
}

function markAllNotificationsRead() {
  notifications.forEach((notification) => {
    notification.read = true;
  });
  saveNotifications();
  renderNotificationCenter();
}

function handleNotificationListClick(event) {
  const button = event.target.closest('button[data-notification-id]');
  if (button) {
    markNotificationRead(button.dataset.notificationId);
  }
}

function loadThemePreference() {
  let savedTheme;
  try {
    savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
  } catch (error) {
    themePreferenceNotice = 'Theme preference cannot be remembered because browser storage is unavailable.';
    console.error('Could not read the theme preference from localStorage.', error);
    return 'light';
  }

  if (savedTheme === null) {
    return 'light';
  }
  if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme;
  }

  themePreferenceNotice = 'Saved theme preference was invalid; light mode is shown.';
  console.warn('Saved theme preference was not "light" or "dark".');
  return 'light';
}

function renderThemeControl() {
  const button = document.getElementById('theme-toggle');
  if (!button) {
    return;
  }

  const isDark = currentTheme === 'dark';
  button.textContent = isDark ? 'Light mode' : 'Dark mode';
  button.setAttribute('aria-pressed', String(isDark));
  button.setAttribute('aria-label', `Enable ${isDark ? 'light' : 'dark'} mode`);

  const feedback = document.getElementById('theme-feedback');
  const message = themePreferenceNotice;
  feedback.textContent = message;
  feedback.hidden = !message;
}

function applyTheme(theme) {
  currentTheme = theme;
  document.documentElement.dataset.theme = theme;
  renderThemeControl();
}

function persistThemePreference() {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, currentTheme);
    themePreferenceNotice = '';
  } catch (error) {
    themePreferenceNotice = 'Theme changed for this page, but the preference could not be saved.';
    console.error('Could not save the theme preference to localStorage.', error);
  }
  renderThemeControl();
}

function initializeThemeToggle() {
  document.getElementById('theme-toggle').addEventListener('click', () => {
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
    persistThemePreference();
  });
  applyTheme(currentTheme);
}

function isValidSlaTargetList(value) {
  return value
    && typeof value === 'object'
    && !Array.isArray(value)
    && TICKET_PRIORITIES.every((priority) => (
      Number.isFinite(value[priority])
      && value[priority] >= 0.25
      && value[priority] <= 720
    ));
}

function loadSlaResponseTargets() {
  let savedTargets;
  try {
    savedTargets = window.localStorage.getItem(SLA_RESPONSE_TARGET_STORAGE_KEY);
  } catch (error) {
    slaSettingsNotice = 'Sample targets could not be loaded from browser storage; defaults are shown.';
    console.error('Could not read sample SLA targets from localStorage.', error);
    return { ...DEFAULT_SLA_RESPONSE_TARGETS };
  }

  if (savedTargets === null) {
    return { ...DEFAULT_SLA_RESPONSE_TARGETS };
  }

  try {
    const parsedTargets = JSON.parse(savedTargets);
    if (isValidSlaTargetList(parsedTargets)) {
      return TICKET_PRIORITIES.reduce((targets, priority) => {
        targets[priority] = parsedTargets[priority];
        return targets;
      }, {});
    }
  } catch (error) {
    console.error('Saved sample SLA targets are not valid JSON.', error);
  }

  slaSettingsNotice = 'Saved sample targets were invalid; defaults are shown.';
  return { ...DEFAULT_SLA_RESPONSE_TARGETS };
}

function saveSlaResponseTargets(targets) {
  try {
    window.localStorage.setItem(SLA_RESPONSE_TARGET_STORAGE_KEY, JSON.stringify(targets));
    slaSettingsNotice = '';
    return true;
  } catch (error) {
    slaSettingsNotice = 'Targets changed on this page, but browser storage could not save them.';
    console.error('Could not save sample SLA targets to localStorage.', error);
    return false;
  }
}

function createDefaultAssets() {
  return DEFAULT_ASSETS.map((asset) => ({ ...asset }));
}

function isValidAsset(asset) {
  if (!asset || typeof asset !== 'object' || Array.isArray(asset)) {
    return false;
  }

  const validAssignee = asset.assignedToType === 'Client'
    ? clients.some((client) => client.id === asset.assignedToId)
    : asset.assignedToType === 'Employee'
      && DEMO_EMPLOYEES.some((employee) => employee.id === asset.assignedToId);

  return typeof asset.assetId === 'string'
    && /^[A-Za-z0-9][A-Za-z0-9-]{2,29}$/.test(asset.assetId.trim())
    && typeof asset.assetName === 'string'
    && asset.assetName.trim().length >= 2
    && asset.assetName.length <= 100
    && ASSET_TYPES.includes(asset.assetType)
    && typeof asset.serialNumber === 'string'
    && asset.serialNumber.trim().length >= 2
    && asset.serialNumber.length <= 80
    && ASSET_ASSIGNEE_TYPES.includes(asset.assignedToType)
    && validAssignee
    && ASSET_STATUSES.includes(asset.status)
    && isValidIsoDate(asset.purchaseDate)
    && (asset.warrantyEndDate === null
      || (isValidIsoDate(asset.warrantyEndDate) && asset.warrantyEndDate >= asset.purchaseDate));
}

function isValidAssetList(value) {
  if (!Array.isArray(value)) {
    return false;
  }

  const assetIds = new Set();
  for (const asset of value) {
    if (!isValidAsset(asset)) {
      return false;
    }

    const normalizedId = asset.assetId.trim().toLowerCase();
    if (assetIds.has(normalizedId)) {
      return false;
    }
    assetIds.add(normalizedId);
  }

  return true;
}

function loadAssets() {
  let savedData;

  try {
    savedData = window.localStorage.getItem(ASSET_STORAGE_KEY);
  } catch (error) {
    assetStorageNotice = 'Browser storage is unavailable. Assets will only remain until this page is closed.';
    console.error('Could not read asset data from localStorage.', error);
    return createDefaultAssets();
  }

  if (savedData === null) {
    return createDefaultAssets();
  }

  let parsedData;
  try {
    parsedData = JSON.parse(savedData);
  } catch (error) {
    assetStorageNotice = 'Saved asset data could not be read. Fictional demo assets are shown instead.';
    console.error('Saved asset data is not valid JSON.', error);
    return createDefaultAssets();
  }

  if (!isValidAssetList(parsedData)) {
    assetStorageNotice = 'Saved asset data has an invalid format. Fictional demo assets are shown instead.';
    console.error('Saved asset data did not match the expected asset structure.');
    return createDefaultAssets();
  }

  return parsedData.map((asset) => ({ ...asset }));
}

function saveAssets() {
  try {
    window.localStorage.setItem(ASSET_STORAGE_KEY, JSON.stringify(assets));
    assetStorageNotice = '';
    return true;
  } catch (error) {
    assetStorageNotice = 'Changes are visible now, but browser storage could not save assets.';
    console.error('Could not save asset data to localStorage.', error);
    return false;
  }
}

function isValidServiceRequest(request) {
  if (!request || typeof request !== 'object' || Array.isArray(request)) {
    return false;
  }

  return typeof request.id === 'string'
    && /^SR-\d+$/.test(request.id)
    && clients.some((client) => client.id === request.clientId)
    && services.some((service) => service.id === request.serviceId)
    && isValidIsoDate(request.requestDate)
    && (request.neededBy === null || isValidIsoDate(request.neededBy))
    && typeof request.description === 'string'
    && request.description.trim().length >= 10
    && request.description.length <= 1000
    && SERVICE_REQUEST_STATUSES.includes(request.status);
}

function isValidServiceRequestList(value) {
  if (!Array.isArray(value)) {
    return false;
  }

  const requestIds = new Set();
  for (const request of value) {
    if (!isValidServiceRequest(request) || requestIds.has(request.id)) {
      return false;
    }

    requestIds.add(request.id);
  }

  return true;
}

function loadServiceRequests() {
  let savedData;

  try {
    savedData = window.localStorage.getItem(SERVICE_REQUEST_STORAGE_KEY);
  } catch (error) {
    serviceRequestStorageNotice = 'Browser storage is unavailable. Service requests may not be retained after closing this page.';
    console.error('Could not read service request data from localStorage.', error);
    return [];
  }

  if (savedData === null || savedData === '[]') {
    return DEFAULT_SERVICE_REQUESTS.map((request) => ({ ...request }));
  }

  let parsedData;
  try {
    parsedData = JSON.parse(savedData);
  } catch (error) {
    serviceRequestStorageNotice = 'Saved service request data could not be read. Restoring default demo requests.';
    console.error('Saved service request data is not valid JSON.', error);
    return DEFAULT_SERVICE_REQUESTS.map((request) => ({ ...request }));
  }

  if (!isValidServiceRequestList(parsedData) || parsedData.length === 0) {
    return DEFAULT_SERVICE_REQUESTS.map((request) => ({ ...request }));
  }

  return parsedData.map((request) => ({ ...request }));
}

function saveServiceRequests() {
  try {
    window.localStorage.setItem(SERVICE_REQUEST_STORAGE_KEY, JSON.stringify(serviceRequests));
    serviceRequestStorageNotice = '';
    return true;
  } catch (error) {
    serviceRequestStorageNotice = 'Changes are visible now, but browser storage could not save service requests.';
    console.error('Could not save service request data to localStorage.', error);
    return false;
  }
}

function getTicketStatistics(ticketList) {
  return ticketList.reduce(
    (statistics, ticket) => {
      statistics.total += 1;

      switch (String(ticket.status || '').trim().toLowerCase()) {
        case 'open':
          statistics.open += 1;
          break;
        case 'in progress':
          statistics.inProgress += 1;
          break;
        case 'resolved':
          statistics.resolved += 1;
          break;
      }

      return statistics;
    },
    { total: 0, open: 0, inProgress: 0, resolved: 0 }
  );
}

function createElement(tagName, className, text) {
  const element = document.createElement(tagName);

  if (className) {
    element.className = className;
  }

  if (text !== undefined) {
    element.textContent = String(text);
  }

  return element;
}

function createBadge(label, type) {
  const normalizedLabel = String(label || '').trim().toLowerCase();
  const classNames = type === 'status'
    ? {
        open: 'status-badge--open',
        'in progress': 'status-badge--progress',
        'on hold': 'status-badge--hold',
        resolved: 'status-badge--resolved',
        closed: 'status-badge--closed'
      }
    : {
        critical: 'priority-badge--critical',
        high: 'priority-badge--high',
        medium: 'priority-badge--medium',
        low: 'priority-badge--low',
        informational: 'priority-badge--informational'
      };
  const badge = createElement(
    'span',
    type === 'status' ? 'status-badge' : 'priority-badge',
    label
  );

  badge.classList.add(classNames[normalizedLabel] || 'badge--default');
  return badge;
}

function createDateElement(dateValue) {
  const time = createElement('time');

  if (!isValidIsoDate(dateValue)) {
    time.textContent = dateValue || 'Date unavailable';
    return time;
  }

  const [year, month, day] = dateValue.split('-').map(Number);
  const parsedDate = new Date(year, month - 1, day, 12);
  time.dateTime = dateValue;
  time.textContent = new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }).format(parsedDate);
  return time;
}

function getClientName(clientId) {
  const client = clients.find((item) => item.id === clientId);
  return client ? client.name : clientId || 'Client unavailable';
}

function getTodayDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function renderTicketStatistics(ticketList) {
  const statistics = getTicketStatistics(ticketList);
  const displayedStatistics = [
    ['stat-total-tickets', statistics.total],
    ['stat-open-tickets', statistics.open],
    ['stat-in-progress-tickets', statistics.inProgress],
    ['stat-resolved-tickets', statistics.resolved]
  ];

  displayedStatistics.forEach(([elementId, value]) => {
    const element = document.getElementById(elementId);
    if (!element) {
      throw new Error(`Dashboard statistic element "${elementId}" was not found.`);
    }

    element.textContent = String(value);
  });

  // Update Pending Requests and Managed Assets on Dashboard
  const pendingRequestsCount = (typeof serviceRequests !== 'undefined' ? serviceRequests : []).filter((req) =>
    ['Submitted', 'In Review', 'In Progress'].includes(req.status)
  ).length;
  const pendingRequestsEl = document.getElementById('stat-pending-requests');
  if (pendingRequestsEl) {
    pendingRequestsEl.textContent = String(pendingRequestsCount);
  }

  const activeAssetsCount = (typeof assets !== 'undefined' ? assets : []).filter((asset) =>
    ['In Use', 'In Stock'].includes(asset.status)
  ).length;
  const managedAssetsEl = document.getElementById('stat-managed-assets');
  if (managedAssetsEl) {
    managedAssetsEl.textContent = String(activeAssetsCount);
  }

  // Update Priority breakdown pills on Dashboard
  const critCount = ticketList.filter((t) => t.priority === 'Critical').length;
  const highCount = ticketList.filter((t) => t.priority === 'High').length;
  const medCount = ticketList.filter((t) => t.priority === 'Medium').length;
  const lowCount = ticketList.filter((t) => t.priority === 'Low' || t.priority === 'Informational').length;
  if (document.getElementById('dash-priority-critical')) document.getElementById('dash-priority-critical').textContent = String(critCount);
  if (document.getElementById('dash-priority-high')) document.getElementById('dash-priority-high').textContent = String(highCount);
  if (document.getElementById('dash-priority-medium')) document.getElementById('dash-priority-medium').textContent = String(medCount);
  if (document.getElementById('dash-priority-low')) document.getElementById('dash-priority-low').textContent = String(lowCount);
}

function renderRecentTickets(ticketList) {
  const tableBody = document.getElementById('recent-tickets-body');
  if (!tableBody) {
    throw new Error('Dashboard recent tickets table body was not found.');
  }

  tableBody.replaceChildren();

  const recentTickets = [...ticketList]
    .sort((first, second) => String(second.createdAt).localeCompare(String(first.createdAt)))
    .slice(0, 5);

  if (recentTickets.length === 0) {
    const row = createElement('tr');
    const emptyCell = createElement(
      'td',
      'empty-state-cell',
      'No tickets yet. Create a ticket to get started.'
    );
    emptyCell.colSpan = 6;
    row.append(emptyCell);
    tableBody.append(row);
    return;
  }

  recentTickets.forEach((ticket) => {
    const row = createElement('tr');
    row.append(
      createElement('td', 'ticket-id-cell', ticket.id || 'ID unavailable'),
      createElement('td', 'ticket-title-cell', ticket.title || 'Untitled ticket')
    );

    const priorityCell = createElement('td');
    priorityCell.append(createBadge(ticket.priority || 'Unspecified', 'priority'));
    row.append(priorityCell);

    const statusCell = createElement('td');
    statusCell.append(createBadge(ticket.status || 'Unknown', 'status'));
    row.append(statusCell);

    row.append(createElement('td', '', ticket.assignedTechnician || 'Unassigned'));

    const dateCell = createElement('td');
    dateCell.append(createDateElement(ticket.createdAt));
    row.append(dateCell);
    tableBody.append(row);
  });
}

function renderServiceOverview(serviceList) {
  const serviceOverview = document.getElementById('service-overview-list');
  if (!serviceOverview) {
    throw new Error('Dashboard service overview container was not found.');
  }

  serviceOverview.replaceChildren();

  if (serviceList.length === 0) {
    serviceOverview.append(
      createElement('p', 'empty-state-message', 'No services are available yet.')
    );
    return;
  }

  const categories = new Map();
  serviceList.forEach((service) => {
    const categoryName = service.category || 'Other';
    categories.set(categoryName, (categories.get(categoryName) || 0) + 1);
  });

  categories.forEach((serviceCount, categoryName) => {
    const categoryCard = createElement('article', 'service-category-card');
    const heading = createElement('h4', '', categoryName);
    const count = createElement(
      'span',
      'service-count',
      `${serviceCount} ${serviceCount === 1 ? 'service' : 'services'}`
    );
    categoryCard.append(heading, count);
    serviceOverview.append(categoryCard);
  });
}

function getServiceById(serviceId) {
  return services.find((service) => service.id === serviceId) || null;
}

function formatServicePrice(service) {
  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(service.price);

  return `${formattedPrice} ${service.priceUnit}`;
}

function createServiceStatusBadge(isActive) {
  return createElement(
    'span',
    `service-status-badge service-status-badge--${isActive ? 'active' : 'inactive'}`,
    isActive ? 'Active' : 'Inactive'
  );
}

function createServiceCard(service) {
  const card = createElement('article', 'service-card');
  const headingRow = createElement('div', 'service-card-heading');
  const heading = createElement('h3', '', service.name);
  const status = createServiceStatusBadge(service.active);
  headingRow.append(heading, status);

  card.append(
    headingRow,
    createElement('span', 'service-category-badge', service.category),
    createElement('p', 'service-card-description', service.description)
  );

  const facts = createElement('dl', 'service-facts');
  const price = createElement('div', 'service-fact');
  price.append(
    createElement('dt', '', 'Price'),
    createElement('dd', '', formatServicePrice(service))
  );
  const sla = createElement('div', 'service-fact');
  sla.append(
    createElement('dt', '', 'SLA response'),
    createElement('dd', '', service.slaResponseTime)
  );
  facts.append(price, sla);
  card.append(facts);

  const actions = createElement('div', 'service-card-actions');
  const detailsButton = createElement('button', 'secondary-button', 'View Details');
  detailsButton.type = 'button';
  detailsButton.dataset.serviceAction = 'view';
  detailsButton.dataset.serviceId = service.id;
  detailsButton.setAttribute('aria-label', `View details for ${service.name}`);

  const requestButton = createElement('button', 'button', 'Request Service');
  requestButton.type = 'button';
  requestButton.dataset.serviceAction = 'request';
  requestButton.dataset.serviceId = service.id;
  requestButton.disabled = !service.active;
  if (!service.active) {
    requestButton.title = 'This service is inactive and cannot be requested.';
  }
  requestButton.setAttribute('aria-label', `Request ${service.name}`);
  actions.append(detailsButton, requestButton);
  card.append(actions);
  return card;
}

function renderServiceCatalog() {
  const catalog = document.getElementById('service-catalog-grid');
  const summary = document.getElementById('service-results-summary');
  if (!catalog || !summary) {
    throw new Error('Service Catalog display elements were not found.');
  }

  const query = document.getElementById('service-search').value.trim().toLowerCase();
  const selectedCategory = document.getElementById('service-category-filter').value;
  const matchingServices = services.filter((service) => {
    const searchableText = `${service.name} ${service.description} ${service.category}`.toLowerCase();
    return (!query || searchableText.includes(query))
      && (!selectedCategory || service.category === selectedCategory);
  });

  catalog.replaceChildren();
  summary.textContent = `Showing ${matchingServices.length} of ${services.length} services.`;

  if (matchingServices.length === 0) {
    catalog.append(
      createElement(
        'p',
        'empty-state-message service-empty-state',
        'No services match your search and category filter.'
      )
    );
    return;
  }

  matchingServices.forEach((service) => catalog.append(createServiceCard(service)));
}

function setServiceFeedback(message) {
  const feedback = document.getElementById('service-feedback');
  feedback.textContent = message;
  feedback.hidden = !message;
}

function appendServiceDetail(container, label, valueElement) {
  container.append(createElement('dt', '', label));
  const description = createElement('dd');
  if (valueElement && typeof valueElement !== 'string') {
    description.append(valueElement);
  } else {
    description.textContent = String(valueElement);
  }
  container.append(description);
}

function openServiceDetails(serviceId) {
  const service = getServiceById(serviceId);
  if (!service) {
    setServiceFeedback('That service could not be found. Refresh the catalog and try again.');
    return;
  }

  selectedServiceDetailsId = service.id;
  document.getElementById('service-details-heading').textContent = service.name;
  document.getElementById('service-details-category').textContent = service.category;

  const content = document.getElementById('service-details-content');
  content.replaceChildren(
    createElement('p', 'service-details-description', service.description)
  );

  const facts = createElement('dl', 'service-details-list');
  appendServiceDetail(facts, 'Price', formatServicePrice(service));
  appendServiceDetail(facts, 'SLA response time', service.slaResponseTime);
  appendServiceDetail(facts, 'Availability', createServiceStatusBadge(service.active));
  content.append(facts);

  const requestButton = document.getElementById('service-details-request');
  requestButton.disabled = !service.active;
  requestButton.dataset.serviceId = service.id;
  requestButton.title = service.active
    ? ''
    : 'This service is inactive and cannot be requested.';

  const dialog = document.getElementById('service-details-dialog');
  if (!dialog.open) {
    dialog.showModal();
  }
}

function handleServiceCatalogClick(event) {
  const button = event.target.closest('button[data-service-action]');
  if (!button) {
    return;
  }

  if (button.dataset.serviceAction === 'view') {
    openServiceDetails(button.dataset.serviceId);
  } else if (button.dataset.serviceAction === 'request') {
    openServiceRequest(button.dataset.serviceId);
  }
}

function renderServiceRequestOptions() {
  const serviceSelect = document.getElementById('service-request-service');
  const clientSelect = document.getElementById('service-request-client');
  if (!serviceSelect || !clientSelect) {
    throw new Error('Service request form selects were not found.');
  }

  serviceSelect.replaceChildren();
  const servicePlaceholder = createElement('option', '', 'Select a service');
  servicePlaceholder.value = '';
  serviceSelect.append(servicePlaceholder);
  services.forEach((service) => {
    const option = createElement(
      'option',
      '',
      `${service.name}${service.active ? '' : ' (Inactive)'}`
    );
    option.value = service.id;
    option.disabled = !service.active;
    serviceSelect.append(option);
  });

  clientSelect.replaceChildren();
  const clientPlaceholder = createElement('option', '', 'Select a client');
  clientPlaceholder.value = '';
  clientSelect.append(clientPlaceholder);
  clients.filter((client) => !client.isArchived).forEach((client) => {
    const option = createElement('option', '', client.name);
    option.value = client.id;
    clientSelect.append(option);
  });
}

function clearServiceRequestErrors() {
  const errorContainer = document.getElementById('service-request-error');
  errorContainer.replaceChildren();
  errorContainer.hidden = true;
  document.querySelectorAll('#service-request-form select, #service-request-form textarea, #service-request-form input')
    .forEach((field) => field.removeAttribute('aria-invalid'));
}

function showServiceRequestErrors(errors) {
  const errorContainer = document.getElementById('service-request-error');
  const errorList = createElement('ul');

  errors.forEach((error) => {
    errorList.append(createElement('li', '', error.message));
    const field = document.getElementById(error.field);
    if (field) {
      field.setAttribute('aria-invalid', 'true');
    }
  });

  errorContainer.replaceChildren(errorList);
  errorContainer.hidden = false;
  const firstInvalidField = document.getElementById(errors[0].field);
  if (firstInvalidField) {
    firstInvalidField.focus();
  }
}

function openServiceRequest(serviceId) {
  const service = getServiceById(serviceId);
  if (!service) {
    setServiceFeedback('That service could not be found. Refresh the catalog and try again.');
    return;
  }
  if (!service.active) {
    setServiceFeedback('This service is inactive and cannot be requested.');
    return;
  }
  if (!currentDemoSession) {
    const message = 'Sign in to a demo role before submitting a service request.';
    setServiceFeedback(message);
    setAuthFeedback(message, 'warning');
    navigateToModule('account');
    return;
  }

  setServiceFeedback('');
  clearServiceRequestErrors();
  navigateToModule('requests');
  updateServiceRequestFeedback(`${service.name} is selected. Complete the form to submit a demo request.`);
  document.getElementById('service-request-service').value = service.id;
  document.getElementById('service-request-service').focus();
}

function updateServiceRequestFeedback(message, type = 'success') {
  serviceRequestFeedback = message;
  const feedback = document.getElementById('service-request-feedback');
  feedback.textContent = message;
  feedback.className = `request-feedback${message ? ` request-feedback--${type}` : ''}`;
  feedback.hidden = !message;
}

function renderServiceRequestStorageNotice() {
  const notice = document.getElementById('service-request-storage-notice');
  notice.textContent = serviceRequestStorageNotice;
  notice.hidden = !serviceRequestStorageNotice;
}

function getServiceRequestById(requestId) {
  return serviceRequests.find((request) => request.id === requestId) || null;
}

function createServiceRequestStatusBadge(status) {
  const classNames = {
    submitted: 'request-status-badge--submitted',
    'in review': 'request-status-badge--review',
    approved: 'request-status-badge--approved',
    'in progress': 'request-status-badge--progress',
    fulfilled: 'request-status-badge--fulfilled',
    rejected: 'request-status-badge--rejected'
  };
  const badge = createElement('span', 'request-status-badge', status);
  badge.classList.add(classNames[String(status).toLowerCase()] || 'badge--default');
  return badge;
}

function getFilteredServiceRequests() {
  const query = document.getElementById('service-request-search').value.trim().toLowerCase();
  const selectedStatus = document.getElementById('service-request-status-filter').value;

  return getServiceRequestsVisibleToCurrentRole().filter((request) => {
    const client = clients.find((item) => item.id === request.clientId);
    const service = getServiceById(request.serviceId);
    const searchableText = [
      request.id,
      client ? client.name : request.clientId,
      service ? service.name : request.serviceId,
      request.description
    ].join(' ').toLowerCase();

    return (!query || searchableText.includes(query))
      && (!selectedStatus || request.status === selectedStatus);
  });
}

function createServiceRequestAction(label, action, request) {
  const button = createElement('button', 'request-action-button', label);
  button.type = 'button';
  button.dataset.requestAction = action;
  button.dataset.requestId = request.id;
  button.setAttribute('aria-label', `${label} request ${request.id}`);
  return button;
}

function renderServiceRequestTable() {
  const tableBody = document.getElementById('service-request-table-body');
  const summary = document.getElementById('service-request-results-summary');
  if (!tableBody || !summary) {
    throw new Error('Service request table elements were not found.');
  }

  const visibleRequests = getFilteredServiceRequests()
    .sort((first, second) => second.requestDate.localeCompare(first.requestDate));
  tableBody.replaceChildren();
  const roleVisibleCount = getServiceRequestsVisibleToCurrentRole().length;
  summary.textContent = `Showing ${visibleRequests.length} of ${roleVisibleCount} ${roleVisibleCount === 1 ? 'request' : 'requests'}.`;

  if (visibleRequests.length === 0) {
    const row = createElement('tr');
    const emptyCell = createElement(
      'td',
      'empty-state-cell',
      roleVisibleCount === 0
        ? 'No service requests yet. Submit the form above to add one.'
        : 'No service requests match your search and status filter.'
    );
    emptyCell.colSpan = 7;
    row.append(emptyCell);
    tableBody.append(row);
    return;
  }

  visibleRequests.forEach((request) => {
    const service = getServiceById(request.serviceId);
    const client = clients.find((item) => item.id === request.clientId);
    const row = createElement('tr');
    const priorityCell = createElement('td', 'request-priority-cell');
    priorityCell.append(createBadge(request.priority || 'Medium', 'priority'));
    row.append(
      createElement('td', 'request-id-cell', request.id),
      createElement('td', '', client ? client.name : 'Client unavailable'),
      createElement('td', 'request-service-cell', service ? service.name : 'Service unavailable'),
      priorityCell
    );

    const dateCell = createElement('td');
    dateCell.append(createDateElement(request.requestDate));
    row.append(dateCell);
    row.append(createElement('td', 'request-description-cell', request.description));

    const statusCell = createElement('td');
    statusCell.append(createServiceRequestStatusBadge(request.status));
    row.append(statusCell);

    const actionsCell = createElement('td', 'request-actions-cell');
    const actions = createElement('div', 'request-row-actions');
    actions.append(createServiceRequestAction('View', 'view', request));
    if (isTechnicianOrAdmin()) {
      actions.append(createServiceRequestAction('Update Status', 'status', request));
      actions.append(createServiceRequestAction('Delete', 'delete', request));
    }
    actionsCell.append(actions);
    row.append(actionsCell);
    tableBody.append(row);
  });
}

function appendServiceRequestDetail(container, label, value, valueElement = null) {
  container.append(createElement('dt', '', label));
  const description = createElement('dd');
  if (valueElement) {
    description.append(valueElement);
  } else {
    description.textContent = value;
  }
  container.append(description);
}

function deleteServiceRequest(requestId) {
  if (!isTechnicianOrAdmin()) {
    updateServiceRequestFeedback('Only Admin and Technician demo roles can delete service requests.', 'warning');
    return;
  }
  const requestIndex = serviceRequests.findIndex((req) => req.id === requestId);
  if (requestIndex < 0) {
    updateServiceRequestFeedback('That service request could not be found.', 'warning');
    return;
  }
  const request = serviceRequests[requestIndex];
  if (!window.confirm(`Delete service request ${request.id}? This cannot be undone.`)) {
    return;
  }
  serviceRequests.splice(requestIndex, 1);
  const saved = saveServiceRequests();
  updateServiceRequestFeedback(
    saved ? `Service request ${request.id} was deleted.` : `Service request ${request.id} was deleted for this session.`,
    'success'
  );
  renderServiceRequestTable();
  renderDashboard(getTicketsVisibleToCurrentRole());
}

function openServiceRequestDetails(requestId, focusStatus = false) {
  const request = getServiceRequestById(requestId);
  if (!request || (isClientRole() && request.clientId !== getCurrentDemoClientId())) {
    updateServiceRequestFeedback('That service request could not be found.', 'warning');
    return;
  }

  activeServiceRequestId = request.id;
  document.getElementById('service-request-details-id').textContent = request.id;
  document.getElementById('service-request-detail-status').value = request.status;

  const detailsList = document.getElementById('service-request-details-list');
  const client = clients.find((item) => item.id === request.clientId);
  const service = getServiceById(request.serviceId);
  detailsList.replaceChildren();
  appendServiceRequestDetail(detailsList, 'Client', client ? client.name : 'Client unavailable');
  appendServiceRequestDetail(detailsList, 'Selected service', service ? service.name : 'Service unavailable');
  appendServiceRequestDetail(detailsList, 'Request date', '', createDateElement(request.requestDate));
  appendServiceRequestDetail(
    detailsList,
    'Needed by',
    request.neededBy ? '' : 'Not specified',
    request.neededBy ? createDateElement(request.neededBy) : null
  );
  appendServiceRequestDetail(detailsList, 'Request details', request.description);
  appendServiceRequestDetail(detailsList, 'Current status', '', createServiceRequestStatusBadge(request.status));

  const dialog = document.getElementById('service-request-details-dialog');
  if (!dialog.open) {
    dialog.showModal();
  }
  if (focusStatus) {
    document.getElementById('service-request-detail-status').focus();
  }
}

function generateServiceRequestId() {
  const highestNumber = serviceRequests.reduce((highest, request) => {
    const match = /^SR-(\d+)$/.exec(request.id);
    return match ? Math.max(highest, Number(match[1])) : highest;
  }, 1000);
  return `SR-${String(highestNumber + 1).padStart(4, '0')}`;
}

function handleServiceRequestSubmit(event) {
  event.preventDefault();
  clearServiceRequestErrors();

  if (!currentDemoSession) {
    setAuthFeedback('Sign in to a demo role before submitting a service request.', 'warning');
    navigateToModule('account');
    return;
  }

  const serviceId = document.getElementById('service-request-service').value;
  const clientId = isClientRole()
    ? getCurrentDemoClientId()
    : document.getElementById('service-request-client').value;
  const prioritySelect = document.getElementById('service-request-priority');
  const priority = prioritySelect ? prioritySelect.value : 'Medium';
  const description = document.getElementById('service-request-description').value.trim();
  const neededBy = document.getElementById('service-request-needed-by').value;
  const service = getServiceById(serviceId);
  const errors = [];

  if (!service || !service.active) {
    errors.push({ field: 'service-request-service', message: 'Select an active service.' });
  }
  if (!clients.some((client) => client.id === clientId && !client.isArchived)) {
    errors.push({ field: 'service-request-client', message: 'Select a client.' });
  }
  if (description.length < 10 || description.length > 1000) {
    errors.push({ field: 'service-request-description', message: 'Enter request details between 10 and 1,000 characters.' });
  }
  if (neededBy && (!isValidIsoDate(neededBy) || neededBy < getTodayDate())) {
    errors.push({ field: 'service-request-needed-by', message: 'Choose a valid date that is today or later.' });
  }

  if (errors.length > 0) {
    showServiceRequestErrors(errors);
    return;
  }

  const request = {
    id: generateServiceRequestId(),
    serviceId,
    clientId,
    priority: priority || 'Medium',
    description,
    neededBy: neededBy || null,
    requestDate: getTodayDate(),
    status: 'Submitted'
  };
  serviceRequests.unshift(request);
  document.getElementById('service-request-form').reset();
  if (isClientRole()) {
    document.getElementById('service-request-client').value = getCurrentDemoClientId();
  }
  const saved = saveServiceRequests();
  updateServiceRequestFeedback(
    saved
      ? `${request.id} was submitted for ${service.name} and saved in this browser.`
      : `${request.id} was submitted for ${service.name}, but it could not be saved in browser storage.`,
    saved ? 'success' : 'warning'
  );
  renderServiceRequestStorageNotice();
  renderServiceRequestTable();
  renderDashboard(getTicketsVisibleToCurrentRole());
}

function handleServiceRequestTableClick(event) {
  const button = event.target.closest('button[data-request-action]');
  if (!button) {
    return;
  }
  if (button.dataset.requestAction === 'delete') {
    deleteServiceRequest(button.dataset.requestId);
    return;
  }
  if (button.dataset.requestAction === 'status' && !isTechnicianOrAdmin()) {
    return;
  }

  openServiceRequestDetails(
    button.dataset.requestId,
    button.dataset.requestAction === 'status'
  );
}

function saveServiceRequestStatus() {
  if (!isTechnicianOrAdmin()) {
    updateServiceRequestFeedback('Only Admin and Technician demo roles can update request status.', 'warning');
    document.getElementById('service-request-details-dialog').close();
    return;
  }

  const request = getServiceRequestById(activeServiceRequestId);
  const newStatus = document.getElementById('service-request-detail-status').value;
  if (!request) {
    updateServiceRequestFeedback('That service request could not be found.', 'warning');
    document.getElementById('service-request-details-dialog').close();
    return;
  }
  if (!SERVICE_REQUEST_STATUSES.includes(newStatus)) {
    updateServiceRequestFeedback('Choose a valid request status.', 'warning');
    return;
  }

  request.status = newStatus;
  const saved = saveServiceRequests();
  document.getElementById('service-request-details-dialog').close();
  updateServiceRequestFeedback(
    saved
      ? `${request.id} status updated to ${newStatus}.`
      : `${request.id} status updated for this session, but could not be saved.`,
    saved ? 'success' : 'warning'
  );
  renderServiceRequestStorageNotice();
  renderServiceRequestTable();
  renderDashboard(getTicketsVisibleToCurrentRole());
}

function renderServiceRequestFeedback() {
  const feedback = document.getElementById('service-request-feedback');
  feedback.textContent = serviceRequestFeedback;
  feedback.hidden = !serviceRequestFeedback;
}

function renderServiceRequestTableAndNotice() {
  renderServiceRequestTable();
  renderServiceRequestStorageNotice();
}

function renderRecentActivity(activityList) {
  const activityContainer = document.getElementById('recent-activity-list');
  if (!activityContainer) {
    throw new Error('Dashboard recent activity list was not found.');
  }

  activityContainer.replaceChildren();

  if (activityList.length === 0) {
    activityContainer.append(
      createElement('li', 'empty-state-message', 'No recent activity to show.')
    );
    return;
  }

  activityList.forEach((activity) => {
    const item = createElement('li', 'activity-item');
    item.append(
      createElement('p', '', activity.description),
      createDateElement(activity.occurredAt)
    );
    activityContainer.append(item);
  });
}

function renderDashboard(ticketList = tickets) {
  renderTicketStatistics(ticketList);
  renderRecentTickets(ticketList);
  renderServiceOverview(services);
  renderRecentActivity(isClientRole() ? [] : recentActivity);
}

function renderTicketFormOptions() {
  const clientSelect = document.getElementById('ticket-client');
  const technicianSelect = document.getElementById('ticket-technician');

  if (!clientSelect || !technicianSelect) {
    throw new Error('Ticket form option controls were not found.');
  }

  clientSelect.replaceChildren();
  const clientPlaceholder = createElement('option', '', 'Select a client');
  clientPlaceholder.value = '';
  clientSelect.append(clientPlaceholder);
  clients.filter((client) => !client.isArchived).forEach((client) => {
    const option = createElement('option', '', client.name);
    option.value = client.id;
    clientSelect.append(option);
  });

  technicianSelect.replaceChildren();
  const technicianPlaceholder = createElement('option', '', 'Unassigned');
  technicianPlaceholder.value = '';
  technicianSelect.append(technicianPlaceholder);
  DEMO_TECHNICIANS.forEach((technician) => {
    const option = createElement('option', '', technician);
    option.value = technician;
    technicianSelect.append(option);
  });
}

function isClientRole() {
  return Boolean(currentDemoSession && currentDemoSession.role === 'Client');
}

function isTechnicianOrAdmin() {
  return Boolean(
    currentDemoSession
    && (currentDemoSession.role === 'Technician' || currentDemoSession.role === 'Admin')
  );
}

function getCurrentDemoClientId() {
  const preferredClient = clients.find(
    (client) => client.id === 'demo-client-north' && !client.isArchived
  );
  const fallbackClient = clients.find((client) => !client.isArchived);
  return (preferredClient || fallbackClient || {}).id || '';
}

function getTicketsVisibleToCurrentRole() {
  return isClientRole()
    ? tickets.filter((ticket) => ticket.clientId === getCurrentDemoClientId())
    : tickets;
}

function getServiceRequestsVisibleToCurrentRole() {
  return isClientRole()
    ? serviceRequests.filter((request) => request.clientId === getCurrentDemoClientId())
    : serviceRequests;
}

function getFilteredTickets() {
  const query = document.getElementById('ticket-search').value.trim().toLowerCase();
  const selectedStatus = document.getElementById('ticket-status-filter').value;
  const selectedPriority = document.getElementById('ticket-priority-filter').value;
  const visibleTickets = getTicketsVisibleToCurrentRole();

  return visibleTickets.filter((ticket) => {
    const matchesSearch = !query
      || ticket.id.toLowerCase().includes(query)
      || ticket.title.toLowerCase().includes(query);
    const matchesStatus = !selectedStatus || ticket.status === selectedStatus;
    const matchesPriority = !selectedPriority || ticket.priority === selectedPriority;

    return matchesSearch && matchesStatus && matchesPriority;
  });
}

function createTicketActionButton(label, action, ticket) {
  const button = createElement('button', 'ticket-action-button', label);
  button.type = 'button';
  button.dataset.ticketAction = action;
  button.dataset.ticketId = ticket.id;
  button.setAttribute('aria-label', `${label} ticket ${ticket.id}`);
  return button;
}

function formatSlaDuration(milliseconds) {
  const hours = milliseconds / 3600000;
  if (hours < 1) {
    return `${Math.max(1, Math.round(milliseconds / 60000))} min`;
  }
  if (hours >= 24) {
    return `${(hours / 24).toFixed(1)} days`;
  }
  return `${hours.toFixed(1)} hours`;
}

function getTicketCreatedTime(ticket) {
  if (isValidIsoTimestamp(ticket.createdAtTimestamp)) {
    return Date.parse(ticket.createdAtTimestamp);
  }

  const [year, month, day] = ticket.createdAt.split('-').map(Number);
  return new Date(year, month - 1, day, 12).getTime();
}

function getTicketSlaEvaluation(ticket, now = Date.now()) {
  const targetHours = slaResponseTargets[ticket.priority];
  const targetMilliseconds = targetHours * 3600000;
  const targetDescription = `${targetHours} ${targetHours === 1 ? 'hour' : 'hours'}`;
  const createdTime = getTicketCreatedTime(ticket);
  const hasResponseTime = isValidIsoTimestamp(ticket.firstRespondedAt);
  const elapsedMilliseconds = hasResponseTime
    ? Math.max(0, Date.parse(ticket.firstRespondedAt) - createdTime)
    : Math.max(0, now - createdTime);
  let state;
  let label;
  let details;

  if (hasResponseTime) {
    const metTarget = elapsedMilliseconds <= targetMilliseconds;
    state = metTarget ? 'met' : 'missed';
    label = metTarget ? 'Met sample target' : 'Missed sample target';
    details = `Response in ${formatSlaDuration(elapsedMilliseconds)} · target ${targetDescription}`;
  } else {
    const targetPassed = elapsedMilliseconds >= targetMilliseconds;
    state = targetPassed ? 'breached' : 'within';
    label = targetPassed ? 'Past sample target' : 'Within sample target';
    details = `No first response recorded · ${formatSlaDuration(elapsedMilliseconds)} elapsed · target ${targetDescription}`;
  }

  return {
    state,
    label,
    details,
    targetHours,
    hasResponseTime,
    elapsedMilliseconds
  };
}

function createTicketSlaIndicator(ticket) {
  const evaluation = getTicketSlaEvaluation(ticket);
  const indicator = createElement('div', 'sla-indicator-group');
  const badge = createElement(
    'span',
    `sla-indicator sla-indicator--${evaluation.state}`,
    evaluation.label
  );
  badge.setAttribute('aria-label', `${evaluation.label}. ${evaluation.details}. Demo estimate only.`);
  const details = createElement('small', 'sla-indicator-detail', evaluation.details);
  indicator.append(badge, details);
  return indicator;
}

function renderSlaSettings() {
  const form = document.getElementById('sla-settings-form');
  if (!form) {
    return;
  }

  TICKET_PRIORITIES.forEach((priority) => {
    const input = form.elements.namedItem(priority);
    if (input && document.activeElement !== input && !input.hasAttribute('aria-invalid')) {
      input.value = String(slaResponseTargets[priority]);
    }
  });

  const isReadOnly = isClientRole();
  form.hidden = isReadOnly;
  document.getElementById('sla-settings-role-note').hidden = !isReadOnly;
  const feedback = document.getElementById('sla-settings-feedback');
  const message = slaSettingsNotice || slaSettingsFeedback;
  feedback.textContent = message;
  const feedbackType = slaSettingsNotice ? 'warning' : slaSettingsFeedbackType;
  feedback.className = `sla-settings-feedback${message ? ` sla-settings-feedback--${feedbackType}` : ''}`;
  feedback.hidden = !message;
}

function handleSlaSettingsSubmit(event) {
  event.preventDefault();
  if (isClientRole()) {
    slaSettingsFeedback = 'This demo role cannot change sample response targets.';
    slaSettingsFeedbackType = 'warning';
    renderSlaSettings();
    return;
  }

  const form = event.currentTarget;
  const nextTargets = {};
  const invalidFields = [];
  TICKET_PRIORITIES.forEach((priority) => {
    const input = form.elements.namedItem(priority);
    const value = input.valueAsNumber;
    if (!input.validity.valid || !Number.isFinite(value) || value < 0.25 || value > 720) {
      input.setAttribute('aria-invalid', 'true');
      invalidFields.push(priority);
      return;
    }

    input.removeAttribute('aria-invalid');
    nextTargets[priority] = value;
  });

  if (invalidFields.length > 0) {
    slaSettingsFeedback = `Enter a target between 0.25 and 720 hours for: ${invalidFields.join(', ')}.`;
    slaSettingsFeedbackType = 'warning';
    renderSlaSettings();
    return;
  }

  slaResponseTargets = nextTargets;
  slaSettingsFeedback = saveSlaResponseTargets(slaResponseTargets)
    ? 'Sample response targets saved.'
    : slaSettingsNotice;
  slaSettingsFeedbackType = slaSettingsNotice ? 'warning' : 'success';
  renderTicketManagement();
}

function restoreDefaultSlaTargets() {
  if (isClientRole()) {
    return;
  }

  slaResponseTargets = { ...DEFAULT_SLA_RESPONSE_TARGETS };
  slaSettingsFeedback = saveSlaResponseTargets(slaResponseTargets)
    ? 'Sample response targets restored to the demo defaults.'
    : slaSettingsNotice;
  slaSettingsFeedbackType = slaSettingsNotice ? 'warning' : 'success';
  renderTicketManagement();
}

function renderTicketTable(ticketList) {
  const tableBody = document.getElementById('ticket-table-body');
  if (!tableBody) {
    throw new Error('Ticket table body was not found.');
  }

  tableBody.replaceChildren();
  const sortedTickets = [...ticketList]
    .sort((first, second) => String(second.createdAt).localeCompare(String(first.createdAt)));

  if (sortedTickets.length === 0) {
    const row = createElement('tr');
    const emptyCell = createElement(
      'td',
      'empty-state-cell',
      getTicketsVisibleToCurrentRole().length === 0
        ? 'No tickets yet. Use Create Ticket to add the first one.'
        : 'No tickets match your search and filters.'
    );
    emptyCell.colSpan = 10;
    row.append(emptyCell);
    tableBody.append(row);
    return;
  }

  sortedTickets.forEach((ticket) => {
    const row = createElement('tr');
    row.append(
      createElement('td', 'ticket-id-cell', ticket.id),
      createElement('td', 'ticket-title-cell', ticket.title),
      createElement('td', '', ticket.category || 'Other / Unclassified'),
      createElement('td', '', getClientName(ticket.clientId))
    );

    const priorityCell = createElement('td');
    priorityCell.append(createBadge(ticket.priority, 'priority'));
    row.append(priorityCell);

    const statusCell = createElement('td');
    statusCell.append(createBadge(ticket.status, 'status'));
    row.append(statusCell);

    row.append(createElement('td', '', ticket.assignedTechnician || 'Unassigned'));
    const createdCell = createElement('td');
    createdCell.append(createDateElement(ticket.createdAt));
    row.append(createdCell);

    const slaCell = createElement('td');
    slaCell.append(createTicketSlaIndicator(ticket));
    row.append(slaCell);

    const actionsCell = createElement('td', 'ticket-actions-cell');
    const actions = createElement('div', 'ticket-row-actions');
    actions.append(createTicketActionButton('View', 'view', ticket));
    if (!isClientRole()) {
      actions.append(
        createTicketActionButton('Edit', 'edit', ticket),
        createTicketActionButton('Delete', 'delete', ticket)
      );
    }
    actionsCell.append(actions);
    row.append(actionsCell);
    tableBody.append(row);
  });
}

function renderTicketFeedback() {
  const feedback = document.getElementById('ticket-feedback');
  if (!feedback) {
    throw new Error('Ticket feedback message element was not found.');
  }

  const message = ticketPersistenceNotice || ticketFeedback.message;
  const type = ticketPersistenceNotice ? 'warning' : ticketFeedback.type;
  feedback.textContent = message;
  feedback.className = `ticket-feedback${message ? ` ticket-feedback--${type}` : ''}`;
  feedback.hidden = !message;
}

function renderTicketManagement() {
  renderSlaSettings();
  const visibleTickets = getFilteredTickets();
  renderTicketTable(visibleTickets);

  const summary = document.getElementById('ticket-results-summary');
  if (!summary) {
    throw new Error('Ticket results summary element was not found.');
  }

  const roleVisibleCount = getTicketsVisibleToCurrentRole().length;
  summary.textContent = `Showing ${visibleTickets.length} of ${roleVisibleCount} ${roleVisibleCount === 1 ? 'ticket' : 'tickets'}.`;
  renderTicketFeedback();
}

function getClientServiceHistory(clientId) {
  const clientTickets = tickets
    .filter((ticket) => ticket.clientId === clientId)
    .map((ticket) => ({
      type: 'Ticket',
      id: ticket.id,
      details: ticket.title,
      status: ticket.status,
      date: ticket.createdAt
    }));
  const clientRequests = serviceRequests
    .filter((request) => request.clientId === clientId)
    .map((request) => {
      const service = getServiceById(request.serviceId);
      return {
        type: 'Service Request',
        id: request.id,
        details: service ? service.name : 'Service unavailable',
        status: request.status,
        date: request.requestDate
      };
    });

  return [...clientTickets, ...clientRequests]
    .sort((first, second) => second.date.localeCompare(first.date));
}

function getClientReferences(clientId) {
  return {
    tickets: tickets.filter((ticket) => ticket.clientId === clientId).length,
    requests: serviceRequests.filter((request) => request.clientId === clientId).length,
    assets: assets.filter((asset) => asset.assignedToType === 'Client' && asset.assignedToId === clientId).length
  };
}

function describeClientReferences(references) {
  const parts = [];
  if (references.tickets) {
    parts.push(`${references.tickets} ${references.tickets === 1 ? 'ticket' : 'tickets'}`);
  }
  if (references.requests) {
    parts.push(`${references.requests} ${references.requests === 1 ? 'service request' : 'service requests'}`);
  }
  if (references.assets) {
    parts.push(`${references.assets} ${references.assets === 1 ? 'asset' : 'assets'}`);
  }
  return parts.join(', ');
}

function getFilteredClients() {
  const query = document.getElementById('client-search').value.trim().toLowerCase();
  const selectedState = document.getElementById('client-state-filter').value;

  return clients.filter((client) => {
    const searchableText = [
      client.id,
      client.name,
      client.company,
      client.email,
      client.phone,
      client.address
    ].join(' ').toLowerCase();
    const matchesSearch = !query || searchableText.includes(query);
    const matchesState = !selectedState
      || (selectedState === 'archived' ? client.isArchived : !client.isArchived);
    return matchesSearch && matchesState;
  });
}

function createClientStateBadge(isArchived) {
  return createElement(
    'span',
    `client-state-badge client-state-badge--${isArchived ? 'archived' : 'active'}`,
    isArchived ? 'Archived' : 'Active'
  );
}

function createClientActionButton(label, action, client) {
  const button = createElement('button', 'client-action-button', label);
  button.type = 'button';
  button.dataset.clientAction = action;
  button.dataset.clientId = client.id;
  button.setAttribute('aria-label', `${label} client ${client.id}`);
  return button;
}

function renderClientTable(clientList) {
  const tableBody = document.getElementById('client-table-body');
  if (!tableBody) {
    throw new Error('Client table body was not found.');
  }

  tableBody.replaceChildren();
  const sortedClients = [...clientList]
    .sort((first, second) => first.name.localeCompare(second.name));

  if (sortedClients.length === 0) {
    const row = createElement('tr');
    const emptyCell = createElement(
      'td',
      'empty-state-cell',
      clients.length === 0
        ? 'No clients yet. Use Add Client to create the first record.'
        : 'No clients match your search and state filter.'
    );
    emptyCell.colSpan = 8;
    row.append(emptyCell);
    tableBody.append(row);
    return;
  }

  sortedClients.forEach((client) => {
    const row = createElement('tr');
    const historyCount = getClientServiceHistory(client.id).length;
    row.append(
      createElement('td', 'client-id-cell', client.id),
      createElement('td', 'client-name-cell', client.name),
      createElement('td', '', client.company),
      createElement('td', 'client-email-cell', client.email),
      createElement('td', '', client.phone),
      createElement(
        'td',
        '',
        historyCount === 0
          ? 'No service records'
          : `${historyCount} ${historyCount === 1 ? 'record' : 'records'}`
      )
    );

    const stateCell = createElement('td');
    stateCell.append(createClientStateBadge(client.isArchived));
    row.append(stateCell);

    const actionsCell = createElement('td', 'client-actions-cell');
    const actions = createElement('div', 'client-row-actions');
    actions.append(
      createClientActionButton('View', 'view', client),
      createClientActionButton('Edit', 'edit', client),
      client.isArchived
        ? createClientActionButton('Restore', 'restore', client)
        : createClientActionButton('Delete', 'delete', client)
    );
    if (client.isArchived) {
      actions.append(createClientActionButton('Delete', 'delete', client));
    }
    actionsCell.append(actions);
    row.append(actionsCell);
    tableBody.append(row);
  });
}

function renderClientFeedback() {
  const feedback = document.getElementById('client-feedback');
  if (!feedback) {
    throw new Error('Client feedback message element was not found.');
  }

  const message = clientStorageNotice || clientFeedback.message;
  const type = clientStorageNotice ? 'warning' : clientFeedback.type;
  feedback.textContent = message;
  feedback.className = `client-feedback${message ? ` client-feedback--${type}` : ''}`;
  feedback.hidden = !message;
}

function renderClientManagement() {
  const visibleClients = getFilteredClients();
  renderClientTable(visibleClients);

  const summary = document.getElementById('client-results-summary');
  if (!summary) {
    throw new Error('Client results summary element was not found.');
  }

  summary.textContent = `Showing ${visibleClients.length} of ${clients.length} ${clients.length === 1 ? 'client' : 'clients'}.`;
  renderClientFeedback();
}

function showClientFeedback(message, type = 'success') {
  clientFeedback = { message, type };
}

function finishClientChange(successMessage) {
  const saved = saveClients();
  showClientFeedback(
    saved ? successMessage : clientStorageNotice,
    saved ? 'success' : 'warning'
  );
  renderTicketFormOptions();
  renderServiceRequestOptions();
  renderAssetAssigneeOptions();
  renderAllModules();
}

function generateClientId() {
  const highestNumber = clients.reduce((highest, client) => {
    const match = /^CL-(\d+)$/i.exec(client.id);
    return match ? Math.max(highest, Number(match[1])) : highest;
  }, 1000);

  let nextNumber = highestNumber + 1;
  let candidate = `CL-${nextNumber}`;
  const existingIds = new Set(clients.map((client) => client.id.toLowerCase()));
  while (existingIds.has(candidate.toLowerCase())) {
    nextNumber += 1;
    candidate = `CL-${nextNumber}`;
  }
  return candidate;
}

function validateClientDetails(details, currentClientId = '') {
  const errors = [];
  const name = String(details.name || '').trim();
  const company = String(details.company || '').trim();
  const email = String(details.email || '').trim();
  const phone = String(details.phone || '').trim();
  const address = String(details.address || '').trim();
  const clientId = String(details.id || '').trim();

  if (!clientId) {
    errors.push({ field: 'client-id', message: 'A client ID is required.' });
  } else if (clients.some((client) => client.id !== currentClientId
    && client.id.toLowerCase() === clientId.toLowerCase())) {
    errors.push({ field: 'client-id', message: 'That client ID is already in use.' });
  }
  if (name.length < 2 || name.length > 100) {
    errors.push({ field: 'client-name', message: 'Enter a client name between 2 and 100 characters.' });
  }
  if (company.length < 2 || company.length > 100) {
    errors.push({ field: 'client-company', message: 'Enter a company name between 2 and 100 characters.' });
  }
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.push({ field: 'client-email', message: 'Enter a valid email address.' });
  }
  if (phone.length < 7 || phone.length > 30) {
    errors.push({ field: 'client-phone', message: 'Enter a phone number between 7 and 30 characters.' });
  }
  if (address.length < 5 || address.length > 250) {
    errors.push({ field: 'client-address', message: 'Enter an address between 5 and 250 characters.' });
  }

  return errors;
}

function clearClientFormErrors() {
  const errorContainer = document.getElementById('client-form-error');
  errorContainer.replaceChildren();
  errorContainer.hidden = true;
  document.querySelectorAll('#client-form input, #client-form textarea')
    .forEach((field) => field.removeAttribute('aria-invalid'));
}

function displayClientFormErrors(errors) {
  const errorContainer = document.getElementById('client-form-error');
  const errorList = createElement('ul');
  errors.forEach((error) => {
    errorList.append(createElement('li', '', error.message));
    const field = document.getElementById(error.field);
    if (field) {
      field.setAttribute('aria-invalid', 'true');
    }
  });
  errorContainer.replaceChildren(errorList);
  errorContainer.hidden = false;
  document.getElementById(errors[0].field).focus();
}

function openClientForm(clientId = null) {
  navigateToModule('clients');
  clearClientFormErrors();
  const form = document.getElementById('client-form');
  const dialog = document.getElementById('client-form-dialog');
  const heading = document.getElementById('client-form-heading');
  const submitButton = document.getElementById('client-form-submit');
  if (!form || !dialog || !heading || !submitButton) {
    throw new Error('Client form could not be opened because required elements are missing.');
  }

  form.reset();
  document.getElementById('client-record-id').value = '';
  const existingClient = clientId ? clients.find((client) => client.id === clientId) : null;
  if (clientId && !existingClient) {
    showClientFeedback('That client could not be found. Refresh the list and try again.', 'warning');
    renderClientManagement();
    return;
  }

  heading.textContent = existingClient ? 'Edit Client' : 'Add Client';
  submitButton.textContent = existingClient ? 'Save Changes' : 'Add Client';
  const client = existingClient || {
    id: generateClientId(),
    name: '',
    company: '',
    email: '',
    phone: '',
    address: ''
  };
  document.getElementById('client-record-id').value = existingClient ? existingClient.id : '';
  document.getElementById('client-id').value = client.id;
  document.getElementById('client-name').value = client.name;
  document.getElementById('client-company').value = client.company;
  document.getElementById('client-email').value = client.email;
  document.getElementById('client-phone').value = client.phone;
  document.getElementById('client-address').value = client.address;

  if (!dialog.open) {
    dialog.showModal();
  }
  document.getElementById('client-name').focus();
}

function handleClientFormSubmit(event) {
  event.preventDefault();
  clearClientFormErrors();

  const details = {
    id: document.getElementById('client-id').value,
    name: document.getElementById('client-name').value,
    company: document.getElementById('client-company').value,
    email: document.getElementById('client-email').value,
    phone: document.getElementById('client-phone').value,
    address: document.getElementById('client-address').value
  };
  const originalClientId = document.getElementById('client-record-id').value;
  const errors = validateClientDetails(details, originalClientId);
  if (errors.length > 0) {
    displayClientFormErrors(errors);
    return;
  }

  const existingIndex = originalClientId
    ? clients.findIndex((client) => client.id === originalClientId)
    : -1;
  if (originalClientId && existingIndex < 0) {
    displayClientFormErrors([
      { field: 'client-name', message: 'This client no longer exists. Close this form and refresh the list.' }
    ]);
    return;
  }

  const existingClient = existingIndex >= 0 ? clients[existingIndex] : null;
  const client = {
    id: details.id.trim(),
    name: details.name.trim(),
    company: details.company.trim(),
    email: details.email.trim(),
    phone: details.phone.trim(),
    address: details.address.trim(),
    isArchived: existingClient ? existingClient.isArchived : false
  };
  if (existingClient) {
    clients.splice(existingIndex, 1, client);
  } else {
    clients.unshift(client);
  }

  document.getElementById('client-form-dialog').close();
  finishClientChange(existingClient ? `${client.name} was updated.` : `${client.name} was added.`);
}

function openClientDetails(clientId) {
  const client = clients.find((item) => item.id === clientId);
  if (!client) {
    showClientFeedback('That client could not be found. Refresh the list and try again.', 'warning');
    renderClientManagement();
    return;
  }

  activeClientDetailsId = client.id;
  document.getElementById('client-details-id').textContent = client.id;
  const detailsList = document.getElementById('client-details-list');
  detailsList.replaceChildren();
  appendTicketDetail(detailsList, 'Name', client.name);
  appendTicketDetail(detailsList, 'Company', client.company);
  appendTicketDetail(detailsList, 'Email', client.email);
  appendTicketDetail(detailsList, 'Phone', client.phone);
  appendTicketDetail(detailsList, 'Address', client.address);
  appendTicketDetail(detailsList, 'State', client.isArchived ? 'Archived' : 'Active');

  const historyBody = document.getElementById('client-history-table-body');
  const history = getClientServiceHistory(client.id);
  historyBody.replaceChildren();
  if (history.length === 0) {
    const row = createElement('tr');
    const cell = createElement('td', 'empty-state-cell', 'No tickets or service requests have been recorded for this client.');
    cell.colSpan = 5;
    row.append(cell);
    historyBody.append(row);
  } else {
    history.forEach((entry) => {
      const row = createElement('tr');
      const recordCell = createElement('td', 'client-history-id-cell', entry.id);
      const dateCell = createElement('td');
      dateCell.append(createDateElement(entry.date));
      row.append(
        createElement('td', '', entry.type),
        recordCell,
        createElement('td', 'client-history-details-cell', entry.details),
        createElement('td', '', entry.status),
        dateCell
      );
      historyBody.append(row);
    });
  }

  const dialog = document.getElementById('client-details-dialog');
  if (!dialog.open) {
    dialog.showModal();
  }
}

function deleteClient(clientId) {
  const clientIndex = clients.findIndex((client) => client.id === clientId);
  if (clientIndex < 0) {
    showClientFeedback('That client could not be found. Refresh the list and try again.', 'warning');
    renderClientManagement();
    return;
  }

  const client = clients[clientIndex];
  const references = getClientReferences(client.id);
  const referenceDescription = describeClientReferences(references);
  const hasReferences = Boolean(referenceDescription);
  const confirmationMessage = hasReferences
    ? `${client.name} is linked to ${referenceDescription}. It will be archived, not removed, so those records keep their client details. Continue?`
    : `Permanently delete ${client.name} (${client.id})? This cannot be undone.`;
  if (!window.confirm(confirmationMessage)) {
    return;
  }

  if (hasReferences) {
    if (client.isArchived) {
      showClientFeedback(
        `${client.name} remains archived because ${referenceDescription} still reference this client.`,
        'warning'
      );
    } else {
      client.isArchived = true;
      finishClientChange(`${client.name} was archived to preserve linked ticket, request, and asset history.`);
    }
    renderClientManagement();
    return;
  }

  clients.splice(clientIndex, 1);
  finishClientChange(`${client.name} was permanently deleted.`);
}

function restoreClient(clientId) {
  const client = clients.find((item) => item.id === clientId);
  if (!client) {
    showClientFeedback('That client could not be found. Refresh the list and try again.', 'warning');
    renderClientManagement();
    return;
  }
  client.isArchived = false;
  finishClientChange(`${client.name} was restored.`);
}

function handleClientTableClick(event) {
  const button = event.target.closest('button[data-client-action]');
  if (!button) {
    return;
  }

  const clientId = button.dataset.clientId;
  switch (button.dataset.clientAction) {
    case 'view':
      openClientDetails(clientId);
      break;
    case 'edit':
      openClientForm(clientId);
      break;
    case 'delete':
      deleteClient(clientId);
      break;
    case 'restore':
      restoreClient(clientId);
      break;
  }
}

function createKnowledgeArticleCard(article) {
  const card = createElement('article', 'knowledge-article-card');
  const category = createElement('span', 'knowledge-category-badge', article.category);
  const heading = createElement('h3', '', article.title);
  const summary = createElement('p', 'knowledge-article-summary', article.summary);
  const meta = createElement(
    'p',
    'knowledge-article-meta',
    `${createDateElement(article.date).textContent} | ${article.viewCount} ${article.viewCount === 1 ? 'view' : 'views'}`
  );
  const readButton = createElement('button', 'secondary-button', 'Read Article');
  readButton.type = 'button';
  readButton.dataset.articleId = article.id;
  readButton.setAttribute('aria-label', `Read ${article.title}`);
  card.append(category, heading, summary, meta, readButton);
  return card;
}

function renderKnowledgeBase() {
  const grid = document.getElementById('knowledge-article-grid');
  const summary = document.getElementById('knowledge-results-summary');
  const query = document.getElementById('knowledge-search').value.trim().toLowerCase();
  const selectedCategory = document.getElementById('knowledge-category-filter').value;
  const matchingArticles = knowledgeArticles.filter((article) => {
    const searchableText = `${article.title} ${article.content}`.toLowerCase();
    return (!query || searchableText.includes(query))
      && (!selectedCategory || article.category === selectedCategory);
  });

  grid.replaceChildren();
  summary.textContent = `Showing ${matchingArticles.length} of ${knowledgeArticles.length} ${knowledgeArticles.length === 1 ? 'article' : 'articles'}.`;
  if (matchingArticles.length === 0) {
    grid.append(createElement(
      'p',
      'empty-state-message knowledge-empty-state',
      'No articles match your search and category filter. Try different words or choose all categories.'
    ));
    return;
  }

  matchingArticles.forEach((article) => grid.append(createKnowledgeArticleCard(article)));
}

function openKnowledgeArticle(articleId) {
  const article = knowledgeArticles.find((item) => item.id === articleId);
  if (!article) {
    return;
  }

  article.viewCount += 1;
  document.getElementById('knowledge-details-category').textContent = article.category;
  document.getElementById('knowledge-details-heading').textContent = article.title;
  document.getElementById('knowledge-details-meta').textContent = [
    `Article ${article.id}`,
    `By ${article.author}`,
    createDateElement(article.date).textContent,
    `${article.viewCount} ${article.viewCount === 1 ? 'view' : 'views'}`
  ].join(' | ');

  const content = document.getElementById('knowledge-article-content');
  content.replaceChildren();
  article.content.split(/\n{2,}/).forEach((paragraph) => {
    content.append(createElement('p', '', paragraph));
  });

  renderKnowledgeBase();
  const dialog = document.getElementById('knowledge-details-dialog');
  if (!dialog.open) {
    dialog.showModal();
  }
}

function handleKnowledgeArticleClick(event) {
  const button = event.target.closest('button[data-article-id]');
  if (button) {
    openKnowledgeArticle(button.dataset.articleId);
  }
}

function getReportDateFilterState() {
  const startDate = document.getElementById('report-start-date').value;
  const endDate = document.getElementById('report-end-date').value;
  const errors = [];

  if (startDate && !isValidIsoDate(startDate)) {
    errors.push('Enter a valid start date.');
  }
  if (endDate && !isValidIsoDate(endDate)) {
    errors.push('Enter a valid end date.');
  }
  if (startDate && endDate && startDate > endDate) {
    errors.push('The start date must be on or before the end date.');
  }

  return { startDate, endDate, errors };
}

function getTicketsForReport(dateFilter) {
  if (!dateFilter.startDate && !dateFilter.endDate) {
    return [...tickets];
  }

  return tickets.filter((ticket) => {
    if (!isValidIsoDate(ticket.createdAt)) {
      return false;
    }

    return (!dateFilter.startDate || ticket.createdAt >= dateFilter.startDate)
      && (!dateFilter.endDate || ticket.createdAt <= dateFilter.endDate);
  });
}

function getTicketResolutionDays(ticket) {
  if (!isValidIsoDate(ticket.createdAt) || !isValidIsoDate(ticket.resolvedAt)) {
    return null;
  }

  const [createdYear, createdMonth, createdDay] = ticket.createdAt.split('-').map(Number);
  const [resolvedYear, resolvedMonth, resolvedDay] = ticket.resolvedAt.split('-').map(Number);
  const createdTime = Date.UTC(createdYear, createdMonth - 1, createdDay);
  const resolvedTime = Date.UTC(resolvedYear, resolvedMonth - 1, resolvedDay);

  if (resolvedTime < createdTime) {
    return null;
  }

  return (resolvedTime - createdTime) / 86400000;
}

function renderReportDistribution(containerId, entries, unitLabel) {
  const container = document.getElementById(containerId);
  container.replaceChildren();

  const largestCount = Math.max(1, ...entries.map((entry) => entry.count));
  entries.forEach((entry) => {
    const row = createElement('div', 'report-bar-row');
    const heading = createElement('div', 'report-bar-heading');
    const displayedUnit = entry.count === 1 ? unitLabel.replace(/s$/, '') : unitLabel;
    heading.append(
      createElement('span', 'report-bar-label', entry.label),
      createElement('span', 'report-bar-value', String(entry.count))
    );

    const progress = createElement('progress', 'report-progress');
    progress.max = largestCount;
    progress.value = entry.count;
    progress.setAttribute('aria-label', `${entry.label}: ${entry.count} ${displayedUnit}`);
    progress.setAttribute('aria-valuetext', `${entry.count} ${displayedUnit}`);
    row.append(heading, progress);
    container.append(row);
  });
}

function getReportCountEntries(ticketList, values, fieldName) {
  return values.map((value) => ({
    label: value,
    count: ticketList.filter((ticket) => ticket[fieldName] === value).length
  }));
}

function renderReports() {
  const dateFilter = appliedReportDateFilter;
  const reportTickets = getTicketsForReport(dateFilter);
  const resolvedTickets = reportTickets.filter(
    (ticket) => ticket.status === 'Resolved' || ticket.status === 'Closed'
  );
  const unresolvedCount = reportTickets.length - resolvedTickets.length;
  const validResolutionDays = reportTickets
    .map(getTicketResolutionDays)
    .filter((days) => days !== null);
  const averageResolution = validResolutionDays.length
    ? validResolutionDays.reduce((sum, days) => sum + days, 0) / validResolutionDays.length
    : null;

  document.getElementById('report-total-tickets').textContent = String(reportTickets.length);
  document.getElementById('report-resolved-tickets').textContent = String(resolvedTickets.length);
  document.getElementById('report-unresolved-tickets').textContent = String(unresolvedCount);
  document.getElementById('report-average-resolution').textContent = averageResolution === null
    ? '—'
    : `${averageResolution.toFixed(1)} days`;
  document.getElementById('report-resolution-sample').textContent = averageResolution === null
    ? 'No valid creation and resolution date pairs'
    : `Based on ${validResolutionDays.length} ${validResolutionDays.length === 1 ? 'ticket' : 'tickets'}`;

  const resRateEl = document.getElementById('report-stat-resolution-rate');
  if (resRateEl) {
    const rate = reportTickets.length > 0
      ? Math.round((resolvedTickets.length / reportTickets.length) * 100)
      : 0;
    resRateEl.textContent = `${rate}%`;
  }
  const pendingReqEl = document.getElementById('report-stat-pending-requests');
  if (pendingReqEl) {
    const pendingCount = (typeof serviceRequests !== 'undefined' ? serviceRequests : []).filter((r) =>
      ['Submitted', 'In Review', 'In Progress'].includes(r.status)
    ).length;
    pendingReqEl.textContent = String(pendingCount);
  }

  const rangeDescription = dateFilter.startDate || dateFilter.endDate
    ? `Showing ${reportTickets.length} of ${tickets.length} tickets created from ${
      dateFilter.startDate ? createDateElement(dateFilter.startDate).textContent : 'any date'
    } through ${dateFilter.endDate ? createDateElement(dateFilter.endDate).textContent : 'any date'}.`
    : `Showing all ${reportTickets.length} tickets.`;
  document.getElementById('report-filter-summary').textContent = rangeDescription;

  const hasTickets = reportTickets.length > 0;
  const ticketDistributionPanels = [
    ['report-status-distribution', getReportCountEntries(reportTickets, TICKET_STATUSES, 'status')],
    ['report-priority-distribution', getReportCountEntries(reportTickets, TICKET_PRIORITIES, 'priority')],
    [
      'report-category-distribution',
      getReportCountEntries(
        reportTickets.map((ticket) => ({
          ...ticket,
          category: ticket.category || 'Other / Unclassified'
        })),
        TICKET_CATEGORIES,
        'category'
      )
    ]
  ];

  ticketDistributionPanels.forEach(([containerId, entries]) => {
    const container = document.getElementById(containerId);
    if (!hasTickets) {
      container.replaceChildren(
        createElement('p', 'empty-state-message', 'No tickets are available for this date range.')
      );
      return;
    }
    renderReportDistribution(containerId, entries, 'tickets');
  });

  const ratingTotal = DEMO_SATISFACTION_RATINGS.reduce((sum, item) => sum + item.rating, 0);
  const averageRating = DEMO_SATISFACTION_RATINGS.length
    ? ratingTotal / DEMO_SATISFACTION_RATINGS.length
    : null;
  document.getElementById('report-average-rating').textContent = averageRating === null
    ? '—'
    : `${averageRating.toFixed(1)} / 5`;
  document.getElementById('report-rating-response-count').textContent =
    `${DEMO_SATISFACTION_RATINGS.length} fictional demo ratings`;
  renderReportDistribution(
    'report-rating-distribution',
    [5, 4, 3, 2, 1].map((rating) => ({
      label: `${rating} ${rating === 1 ? 'star' : 'stars'}`,
      count: DEMO_SATISFACTION_RATINGS.filter((item) => item.rating === rating).length
    })),
    'demo ratings'
  );
}

function setReportFeedback(message, type = 'success') {
  const feedback = document.getElementById('report-feedback');
  feedback.textContent = message;
  feedback.className = `report-feedback${message ? ` report-feedback--${type}` : ''}`;
  feedback.hidden = !message;
}

function escapeCsvField(value) {
  const text = value === null || value === undefined ? '' : String(value);
  const spreadsheetSafeText = /^[\u0000-\u0020]*[=+\-@]/.test(text)
    ? `'${text}`
    : text;
  return `"${spreadsheetSafeText.replace(/"/g, '""')}"`;
}

function exportTicketReport() {
  const dateFilter = appliedReportDateFilter;
  if (
    typeof window.Blob !== 'function'
    || !window.URL
    || typeof window.URL.createObjectURL !== 'function'
  ) {
    setReportFeedback('CSV export is not supported by this browser.', 'warning');
    return;
  }

  const reportTickets = getTicketsForReport(dateFilter);
  const columns = [
    ['Ticket ID', (ticket) => ticket.id],
    ['Title', (ticket) => ticket.title],
    ['Category', (ticket) => ticket.category || 'Other / Unclassified'],
    ['Client', (ticket) => getClientName(ticket.clientId)],
    ['Priority', (ticket) => ticket.priority],
    ['Status', (ticket) => ticket.status],
    ['Assigned Technician', (ticket) => ticket.assignedTechnician || 'Unassigned'],
    ['Created Date', (ticket) => ticket.createdAt],
    ['Resolved Date', (ticket) => ticket.resolvedAt],
    ['Resolution Days', (ticket) => getTicketResolutionDays(ticket)]
  ];
  const csvRows = [
    columns.map(([label]) => label),
    ...reportTickets.map((ticket) => columns.map(([, getValue]) => getValue(ticket)))
  ];
  const csvContent = `\uFEFF${csvRows
    .map((row) => row.map(escapeCsvField).join(','))
    .join('\r\n')}`;
  const blob = new window.Blob([csvContent], { type: 'text/csv;charset=utf-8' });
  let downloadUrl;

  try {
    downloadUrl = window.URL.createObjectURL(blob);
    const link = createElement('a');
    link.href = downloadUrl;
    link.download = `itservicepro-ticket-report-${dateFilter.startDate || 'all'}-to-${dateFilter.endDate || 'all'}.csv`;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => window.URL.revokeObjectURL(downloadUrl), 0);
    setReportFeedback(`CSV exported for ${reportTickets.length} tickets.`);
  } catch (error) {
    if (downloadUrl) {
      window.URL.revokeObjectURL(downloadUrl);
    }
    console.error('Could not export the ticket report as CSV.', error);
    setReportFeedback('The ticket report could not be exported. Try again in this browser.', 'warning');
  }
}

function initializeReports() {
  document.getElementById('report-filters').addEventListener('submit', (event) => {
    event.preventDefault();
    const dateFilter = getReportDateFilterState();
    if (dateFilter.errors.length > 0) {
      setReportFeedback(dateFilter.errors.join(' '), 'warning');
      return;
    }

    appliedReportDateFilter = {
      startDate: dateFilter.startDate,
      endDate: dateFilter.endDate
    };
    setReportFeedback('');
    renderReports();
  });

  document.getElementById('reset-report-filters').addEventListener('click', () => {
    document.getElementById('report-filters').reset();
    appliedReportDateFilter = { startDate: '', endDate: '' };
    setReportFeedback('');
    renderReports();
  });
  document.getElementById('export-ticket-report-button').addEventListener('click', exportTicketReport);
  document.getElementById('print-report-button')?.addEventListener('click', () => {
    window.print();
  });
}

function initializeNotificationCenter() {
  const button = document.getElementById('notification-button');
  const panel = document.getElementById('notification-panel');
  button.addEventListener('click', () => {
    setNotificationPanelOpen(panel.hidden);
  });
  document.getElementById('mark-all-notifications-read')
    .addEventListener('click', markAllNotificationsRead);
  document.getElementById('notification-list')
    .addEventListener('click', handleNotificationListClick);
  document.addEventListener('click', (event) => {
    const area = document.querySelector('.notification-area');
    if (!area.contains(event.target)) {
      setNotificationPanelOpen(false);
    }
  });
  renderNotificationCenter();
}

function renderAllModules() {
  renderNotificationCenter();
  renderDashboard(getTicketsVisibleToCurrentRole());
  renderTicketManagement();
  renderServiceCatalog();
  renderServiceRequestFeedback();
  renderServiceRequestTableAndNotice();
  renderAssetManagement();
  renderClientManagement();
  renderKnowledgeBase();
  renderReports();
}

function loadDemoSession() {
  let savedSession;

  try {
    savedSession = window.sessionStorage.getItem(DEMO_SESSION_STORAGE_KEY);
  } catch (error) {
    demoSessionStorageNotice = 'Session storage is unavailable. This demo sign-in will last only until the page is closed.';
    console.error('Could not read the simulated demo session.', error);
    return null;
  }

  if (!savedSession) {
    return { name: DEMO_ACCOUNTS.Admin.name, role: 'Admin' };
  }

  try {
    const parsedSession = JSON.parse(savedSession);
    if (parsedSession && (parsedSession.role === 'Guest' || parsedSession.role === 'Public')) {
      currentUnauthenticatedRole = parsedSession.role;
      return null;
    }
    if (
      !parsedSession
      || typeof parsedSession.name !== 'string'
      || parsedSession.name.trim().length < 2
      || parsedSession.name.length > 80
      || !DEMO_ROLES.includes(parsedSession.role)
    ) {
      demoSessionStorageNotice = 'The saved demo session was invalid and has been ignored.';
      return null;
    }

    return { name: parsedSession.name.trim(), role: parsedSession.role };
  } catch (error) {
    demoSessionStorageNotice = 'The saved demo session could not be read and has been ignored.';
    console.error('Saved demo session data is not valid JSON.', error);
    return null;
  }
}

function hasModuleAccess(moduleName) {
  const role = currentDemoSession ? currentDemoSession.role : 'Guest';
  return ROLE_MODULE_ACCESS[role].includes(moduleName);
}

function setAuthFeedback(message, type = 'success') {
  const feedback = document.getElementById('auth-feedback');
  feedback.textContent = message;
  feedback.className = `auth-feedback auth-feedback--${type}`;
  feedback.hidden = !message;
}

function setRoleAccessFeedback(message, type = 'success') {
  const feedback = document.getElementById('role-access-feedback');
  feedback.textContent = message;
  feedback.className = `role-access-feedback role-access-feedback--${type}`;
  feedback.hidden = !message;
}

function setDemoSessionStorage(session) {
  try {
    window.sessionStorage.setItem(
      DEMO_SESSION_STORAGE_KEY,
      JSON.stringify({ name: session.name, role: session.role })
    );
    demoSessionStorageNotice = '';
  } catch (error) {
    demoSessionStorageNotice = 'Session storage is unavailable. This demo sign-in will last only until the page is closed.';
    console.error('Could not save the simulated demo session.', error);
  }
}

function closeUserMenu() {
  const panel = document.getElementById('user-menu-panel');
  if (panel) {
    panel.hidden = true;
  }
  const profile = document.getElementById('user-profile');
  if (profile) {
    profile.setAttribute('aria-expanded', 'false');
  }
}

function applyRoleInterface() {
  const role = currentDemoSession ? currentDemoSession.role : 'Guest';
  const isClient = isClientRole();
  const hasSession = Boolean(currentDemoSession);
  const displayName = hasSession ? currentDemoSession.name : 'Guest';
  const initials = displayName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('') || 'G';

  document.getElementById('user-avatar').textContent = initials;
  const userMenuAvatar = document.getElementById('user-menu-avatar');
  if (userMenuAvatar) {
    userMenuAvatar.textContent = initials;
  }
  document.getElementById('user-profile-name').textContent = displayName;
  document.getElementById('user-profile').setAttribute(
    'aria-label',
    hasSession ? `Open profile menu for ${displayName}` : 'Open profile menu'
  );
  document.getElementById('user-menu-identity').textContent = displayName;

  let roleTitle = 'Public Demo Access';
  if (hasSession) {
    if (role === 'Admin') {
      roleTitle = 'Admin (Full Access)';
    } else if (role === 'Technician') {
      roleTitle = 'Technician';
    } else if (role === 'Client') {
      roleTitle = 'Client';
    } else {
      roleTitle = `${role} Demo Role`;
    }
  } else {
    roleTitle = (currentUnauthenticatedRole === 'Public') ? 'Public (Read-only)' : 'Public Demo Access';
  }
  document.getElementById('user-menu-role').textContent = roleTitle;

  const quickRoleSelect = document.getElementById('quick-role-select');
  if (quickRoleSelect) {
    const targetVal = hasSession ? role : (currentUnauthenticatedRole || 'Guest');
    if (quickRoleSelect.value !== targetVal) {
      quickRoleSelect.value = targetVal;
    }
  }
  const logoutBtn = document.getElementById('logout-button');
  if (logoutBtn) {
    logoutBtn.hidden = false;
  }
  document.getElementById('account-auth-panels').hidden = hasSession;
  document.getElementById('account-session-panel').hidden = !hasSession;
  document.getElementById('account-logout-button').hidden = !hasSession;

  if (hasSession) {
    const clientSummary = isClient
      ? ` Linked to ${getClientName(getCurrentDemoClientId())} in the shared demo data.`
      : '';
    document.getElementById('account-session-summary').textContent =
      `${displayName} is using the ${role} demo role.${clientSummary}`;
    document.getElementById('account-session-storage').textContent = demoSessionStorageNotice
      || 'Only your display name and demo role are stored in this tab session. Your email and password are not saved.';
  }

  const ticketClient = document.getElementById('ticket-client');
  const requestClient = document.getElementById('service-request-client');
  ticketClient.disabled = isClient;
  requestClient.disabled = isClient;
  if (isClient) {
    const demoClientId = getCurrentDemoClientId();
    ticketClient.value = demoClientId;
    requestClient.value = demoClientId;
  }

  document.getElementById('ticket-status').closest('.form-field').hidden = isClient;
  document.getElementById('ticket-technician').closest('.form-field').hidden = isClient;
  document.getElementById('ticket-details-edit').hidden = isClient;
  document.getElementById('request-status-editor').hidden = !isTechnicianOrAdmin();
  document.getElementById('service-request-status-save').hidden = !isTechnicianOrAdmin();
  document.getElementById('new-ticket-button').hidden = !hasSession;
  document.getElementById('create-ticket-button').hidden = !hasSession;

  const dashboardNotice = document.getElementById('dashboard-role-notice');
  dashboardNotice.textContent = isClient
    ? 'Client demo view shows only tickets linked to your selected demo client. Records are fictional; role limits can be bypassed because this app has no backend.'
    : '';
  dashboardNotice.hidden = !isClient;
  document.getElementById('ticket-role-notice').textContent = isClient
    ? 'Client demo mode: you can create and view tickets linked to your demo client. Editing and deletion are unavailable. These UI limits are not security controls.'
    : '';
  document.getElementById('ticket-role-notice').hidden = !isClient;
  document.getElementById('request-role-notice').textContent = isClient
    ? 'Client demo mode: you can create and view service requests linked to your demo client. Status changes are unavailable. These UI limits are not security controls.'
    : '';
  document.getElementById('request-role-notice').hidden = !isClient;
  document.getElementById('dashboard-overview').textContent = isClient
    ? 'A summary of tickets linked to your selected fictional demo client.'
    : 'Here is a quick overview of support tickets and service activity.';

  closeUserMenu();
}

function displayAuthFormErrors(errorId, errors) {
  const errorContainer = document.getElementById(errorId);
  errorContainer.textContent = errors.map((error) => error.message).join(' ');
  errorContainer.hidden = false;
  errors.forEach((error) => {
    document.getElementById(error.field).setAttribute('aria-invalid', 'true');
  });
  document.getElementById(errors[0].field).focus();
}

function clearAuthFormErrors(formId, errorId) {
  const form = document.getElementById(formId);
  const errorContainer = document.getElementById(errorId);
  errorContainer.textContent = '';
  errorContainer.hidden = true;
  form.querySelectorAll('input, select').forEach((field) => field.removeAttribute('aria-invalid'));
}

function isValidDemoEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function startDemoSession(session, feedbackMessage) {
  currentDemoSession = {
    name: session.name.trim().slice(0, 80),
    role: session.role
  };
  setDemoSessionStorage(currentDemoSession);
  document.getElementById('login-form').reset();
  document.getElementById('registration-form').reset();
  applyRoleInterface();
  renderAllModules();
  navigateToModule('dashboard');
  setRoleAccessFeedback(demoSessionStorageNotice || feedbackMessage, demoSessionStorageNotice ? 'warning' : 'success');
}

function handleDemoLoginSubmit(event) {
  event.preventDefault();
  clearAuthFormErrors('login-form', 'login-error');

  const emailField = document.getElementById('login-email');
  const passwordField = document.getElementById('login-password');
  const email = emailField.value.trim().toLowerCase();
  const passwordLength = passwordField.value.length;
  passwordField.value = '';
  const errors = [];

  if (!isValidDemoEmail(email)) {
    errors.push({ field: 'login-email', message: 'Enter a valid demo email address.' });
  }
  if (passwordLength < 8) {
    errors.push({ field: 'login-password', message: 'Enter a temporary demo password with at least 8 characters.' });
  }

  const demoAccount = Object.entries(DEMO_ACCOUNTS)
    .find(([, account]) => account.email.toLowerCase() === email);
  if (isValidDemoEmail(email) && !demoAccount) {
    errors.push({
      field: 'login-email',
      message: 'No demo account uses that email. Choose one of the listed demo accounts.'
    });
  }

  if (errors.length > 0) {
    displayAuthFormErrors('login-error', errors);
    return;
  }

  const [role, account] = demoAccount;
  startDemoSession(
    { name: account.name, role },
    `Signed in as ${role}. This is a simulated demo session.`
  );
}

function handleDemoRegistrationSubmit(event) {
  event.preventDefault();
  clearAuthFormErrors('registration-form', 'registration-error');

  const nameField = document.getElementById('register-name');
  const emailField = document.getElementById('register-email');
  const roleField = document.getElementById('register-role');
  const passwordField = document.getElementById('register-password');
  const confirmField = document.getElementById('register-password-confirm');
  const name = nameField.value.trim();
  const email = emailField.value.trim();
  const role = roleField.value;
  const password = passwordField.value;
  const passwordConfirm = confirmField.value;
  passwordField.value = '';
  confirmField.value = '';
  const errors = [];

  if (name.length < 2 || name.length > 80) {
    errors.push({ field: 'register-name', message: 'Enter a display name between 2 and 80 characters.' });
  }
  if (!isValidDemoEmail(email)) {
    errors.push({ field: 'register-email', message: 'Enter a valid email address for this demo form.' });
  }
  if (role !== 'Technician' && role !== 'Client') {
    errors.push({ field: 'register-role', message: 'Choose Technician or Client for a temporary profile.' });
  }
  if (password.length < 8) {
    errors.push({ field: 'register-password', message: 'Use a temporary demo password with at least 8 characters.' });
  }
  if (passwordConfirm !== password) {
    errors.push({ field: 'register-password-confirm', message: 'The temporary passwords do not match.' });
  }

  if (errors.length > 0) {
    displayAuthFormErrors('registration-error', errors);
    return;
  }

  startDemoSession(
    { name, role },
    `Temporary ${role} profile created for this tab only. No account or password was saved.`
  );
}

function logoutDemoSession() {
  try {
    window.sessionStorage.removeItem(DEMO_SESSION_STORAGE_KEY);
    demoSessionStorageNotice = '';
  } catch (error) {
    demoSessionStorageNotice = 'The stored demo session could not be cleared from this tab.';
    console.error('Could not clear the simulated demo session.', error);
  }

  currentDemoSession = null;
  currentUnauthenticatedRole = 'Guest';
  applyRoleInterface();
  renderAllModules();
  navigateToModule('dashboard');
  closeUserMenu();
  setRoleAccessFeedback(
    demoSessionStorageNotice || 'You are signed out. Public demo modules remain available.',
    demoSessionStorageNotice ? 'warning' : 'success'
  );
}

function initializeAuthentication() {
  document.getElementById('quick-role-select')?.addEventListener('change', (event) => {
    applyDemoRole(event.target.value);
    closeUserMenu();
  });
  document.getElementById('login-form').addEventListener('submit', handleDemoLoginSubmit);
  document.getElementById('registration-form').addEventListener('submit', handleDemoRegistrationSubmit);
  document.querySelectorAll('[data-demo-role]').forEach((button) => {
    button.addEventListener('click', () => {
      const role = button.dataset.demoRole;
      const account = DEMO_ACCOUNTS[role];
      if (!account) {
        setAuthFeedback('That demo account is unavailable. Refresh and try again.', 'warning');
        return;
      }

      startDemoSession(
        { name: account.name, role },
        `Signed in as ${role}. No password was requested or stored.`
      );
    });
  });

  document.getElementById('user-profile').addEventListener('click', () => {
    const panel = document.getElementById('user-menu-panel');
    const isOpen = !panel.hidden;
    panel.hidden = isOpen;
    document.getElementById('user-profile').setAttribute('aria-expanded', String(!isOpen));
  });
  document.getElementById('logout-button').addEventListener('click', () => {
    logoutDemoSession();
    closeUserMenu();
  });
  document.getElementById('account-logout-button').addEventListener('click', logoutDemoSession);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeUserMenu();
    }
  });
  document.addEventListener('click', (event) => {
    const userMenu = document.querySelector('.user-menu');
    if (!userMenu.contains(event.target)) {
      closeUserMenu();
    }
  });

  applyRoleInterface();
  if (demoSessionStorageNotice) {
    setAuthFeedback(demoSessionStorageNotice, 'warning');
  }
}

function getAssetAssigneeName(asset) {
  const assigneeList = asset.assignedToType === 'Client' ? clients : DEMO_EMPLOYEES;
  const assignee = assigneeList.find((item) => item.id === asset.assignedToId);
  return assignee ? assignee.name : 'Assignee unavailable';
}

function getFilteredAssets() {
  const query = document.getElementById('asset-search').value.trim().toLowerCase();
  const selectedStatus = document.getElementById('asset-status-filter').value;

  return assets.filter((asset) => {
    const searchableText = [
      asset.assetId,
      asset.assetName,
      asset.assetType,
      asset.serialNumber,
      asset.assignedToType,
      getAssetAssigneeName(asset)
    ].join(' ').toLowerCase();
    return (!query || searchableText.includes(query))
      && (!selectedStatus || asset.status === selectedStatus);
  });
}

function createAssetStatusBadge(status) {
  const statusClass = status.toLowerCase().replace(/\s+/g, '-');
  return createElement('span', `asset-status-badge asset-status-badge--${statusClass}`, status);
}

function getWarrantyIndicator(asset) {
  if (!asset.warrantyEndDate) {
    return { label: 'No warranty date', className: 'asset-warranty-badge--missing' };
  }

  const todayParts = getTodayDate().split('-').map(Number);
  const endDateParts = asset.warrantyEndDate.split('-').map(Number);
  const today = Date.UTC(todayParts[0], todayParts[1] - 1, todayParts[2]);
  const warrantyEnd = Date.UTC(endDateParts[0], endDateParts[1] - 1, endDateParts[2]);
  const daysRemaining = Math.round((warrantyEnd - today) / 86400000);

  if (daysRemaining < 0) {
    return { label: 'Expired', className: 'asset-warranty-badge--expired' };
  }
  if (daysRemaining === 0) {
    return { label: 'Expires today', className: 'asset-warranty-badge--soon' };
  }
  if (daysRemaining <= WARRANTY_WARNING_DAYS) {
    return {
      label: `Expires in ${daysRemaining} ${daysRemaining === 1 ? 'day' : 'days'}`,
      className: 'asset-warranty-badge--soon'
    };
  }

  return { label: 'Covered', className: 'asset-warranty-badge--covered' };
}

function createWarrantyCell(asset) {
  const cellContent = createElement('div', 'asset-warranty-cell');
  const warrantyDate = asset.warrantyEndDate
    ? createDateElement(asset.warrantyEndDate)
    : createElement('span', '', 'Not provided');
  const indicator = getWarrantyIndicator(asset);
  const badge = createElement('span', `asset-warranty-badge ${indicator.className}`, indicator.label);
  cellContent.append(warrantyDate, badge);
  return cellContent;
}

function createAssetActionButton(label, action, asset) {
  const button = createElement('button', 'asset-action-button', label);
  button.type = 'button';
  button.dataset.assetAction = action;
  button.dataset.assetId = asset.assetId;
  button.setAttribute('aria-label', `${label} asset ${asset.assetId}`);
  return button;
}

function renderAssetTable(assetList) {
  const tableBody = document.getElementById('asset-table-body');
  if (!tableBody) {
    throw new Error('Asset table body was not found.');
  }

  tableBody.replaceChildren();
  const sortedAssets = [...assetList]
    .sort((first, second) => first.assetId.localeCompare(second.assetId, undefined, { numeric: true }));

  if (sortedAssets.length === 0) {
    const row = createElement('tr');
    const emptyCell = createElement(
      'td',
      'empty-state-cell',
      assets.length === 0
        ? 'No assets yet. Use Add Asset to create the first record.'
        : 'No assets match your search and status filter.'
    );
    emptyCell.colSpan = 9;
    row.append(emptyCell);
    tableBody.append(row);
    return;
  }

  sortedAssets.forEach((asset) => {
    const row = createElement('tr');
    row.append(
      createElement('td', 'asset-id-cell', asset.assetId),
      createElement('td', 'asset-name-cell', asset.assetName),
      createElement('td', '', asset.assetType),
      createElement('td', 'asset-serial-cell', asset.serialNumber),
      createElement('td', 'asset-assignee-cell', getAssetAssigneeName(asset))
    );

    const statusCell = createElement('td');
    statusCell.append(createAssetStatusBadge(asset.status));
    row.append(statusCell);

    const purchaseCell = createElement('td');
    purchaseCell.append(createDateElement(asset.purchaseDate));
    row.append(purchaseCell);

    const warrantyCell = createElement('td');
    warrantyCell.append(createWarrantyCell(asset));
    row.append(warrantyCell);

    const actionsCell = createElement('td', 'asset-actions-cell');
    const actions = createElement('div', 'asset-row-actions');
    actions.append(
      createAssetActionButton('Edit', 'edit', asset),
      createAssetActionButton('Delete', 'delete', asset)
    );
    actionsCell.append(actions);
    row.append(actionsCell);
    tableBody.append(row);
  });
}

function renderAssetFeedback() {
  const feedback = document.getElementById('asset-feedback');
  if (!feedback) {
    throw new Error('Asset feedback message element was not found.');
  }

  const message = assetStorageNotice || assetFeedback.message;
  const type = assetStorageNotice ? 'warning' : assetFeedback.type;
  feedback.textContent = message;
  feedback.className = `asset-feedback${message ? ` asset-feedback--${type}` : ''}`;
  feedback.hidden = !message;
}

function renderAssetManagement() {
  const visibleAssets = getFilteredAssets();
  renderAssetTable(visibleAssets);

  const summary = document.getElementById('asset-results-summary');
  if (!summary) {
    throw new Error('Asset results summary element was not found.');
  }

  summary.textContent = `Showing ${visibleAssets.length} of ${assets.length} ${assets.length === 1 ? 'asset' : 'assets'}.`;
  renderAssetFeedback();
}

function showAssetFeedback(message, type = 'success') {
  assetFeedback = { message, type };
}

function finishAssetChange(successMessage) {
  const saved = saveAssets();
  showAssetFeedback(
    saved ? successMessage : assetStorageNotice,
    saved ? 'success' : 'warning'
  );
  renderAllModules();
}

function isDuplicateAssetId(assetId, currentAssetId = '') {
  const normalizedId = assetId.trim().toLowerCase();
  return assets.some((asset) => asset.assetId !== currentAssetId
    && asset.assetId.trim().toLowerCase() === normalizedId);
}

function validateAssetDetails(details, currentAssetId = '') {
  const errors = [];
  const assetId = String(details.assetId || '').trim();
  const assetName = String(details.assetName || '').trim();
  const serialNumber = String(details.serialNumber || '').trim();

  if (!/^[A-Za-z0-9][A-Za-z0-9-]{2,29}$/.test(assetId)) {
    errors.push({ field: 'asset-id', message: 'Enter an asset ID using 3 to 30 letters, numbers, or hyphens.' });
  } else if (isDuplicateAssetId(assetId, currentAssetId)) {
    errors.push({ field: 'asset-id', message: 'That asset ID is already in use. Choose a unique ID.' });
  }
  if (assetName.length < 2 || assetName.length > 100) {
    errors.push({ field: 'asset-name', message: 'Enter an asset name between 2 and 100 characters.' });
  }
  if (!ASSET_TYPES.includes(details.assetType)) {
    errors.push({ field: 'asset-type', message: 'Choose Hardware or Software.' });
  }
  if (serialNumber.length < 2 || serialNumber.length > 80) {
    errors.push({ field: 'asset-serial-number', message: 'Enter a serial number between 2 and 80 characters.' });
  }
  if (!ASSET_ASSIGNEE_TYPES.includes(details.assignedToType)) {
    errors.push({ field: 'asset-assignee-type', message: 'Choose whether the asset is assigned to a client or employee.' });
  } else {
    const assigneeList = details.assignedToType === 'Client'
      ? clients.filter((client) => !client.isArchived)
      : DEMO_EMPLOYEES;
    const existingAsset = assets.find((asset) => asset.assetId === currentAssetId);
    const selectedArchivedAssignee = details.assignedToType === 'Client'
      && existingAsset
      && existingAsset.assignedToId === details.assignedToId
      && clients.some((client) => client.id === details.assignedToId);
    if (!assigneeList.some((assignee) => assignee.id === details.assignedToId) && !selectedArchivedAssignee) {
      errors.push({ field: 'asset-assignee', message: 'Select a valid client or employee.' });
    }
  }
  if (!ASSET_STATUSES.includes(details.status)) {
    errors.push({ field: 'asset-status', message: 'Choose a valid asset status.' });
  }
  if (!isValidIsoDate(details.purchaseDate)) {
    errors.push({ field: 'asset-purchase-date', message: 'Enter a valid purchase date.' });
  }
  if (details.warrantyEndDate && !isValidIsoDate(details.warrantyEndDate)) {
    errors.push({ field: 'asset-warranty-end-date', message: 'Enter a valid warranty end date or leave it blank.' });
  } else if (
    details.warrantyEndDate
    && isValidIsoDate(details.purchaseDate)
    && details.warrantyEndDate < details.purchaseDate
  ) {
    errors.push({ field: 'asset-warranty-end-date', message: 'Warranty end date cannot be before the purchase date.' });
  }

  return errors;
}

function clearAssetFormErrors() {
  const errorContainer = document.getElementById('asset-form-error');
  errorContainer.replaceChildren();
  errorContainer.hidden = true;

  document.querySelectorAll('#asset-form input, #asset-form select')
    .forEach((field) => field.removeAttribute('aria-invalid'));
}

function displayAssetFormErrors(errors) {
  const errorContainer = document.getElementById('asset-form-error');
  const errorList = createElement('ul');

  errors.forEach((error) => {
    errorList.append(createElement('li', '', error.message));
    const field = document.getElementById(error.field);
    if (field) {
      field.setAttribute('aria-invalid', 'true');
    }
  });

  errorContainer.replaceChildren(errorList);
  errorContainer.hidden = false;
  const firstInvalidField = document.getElementById(errors[0].field);
  if (firstInvalidField) {
    firstInvalidField.focus();
  }
}

function renderAssetAssigneeOptions(selectedId = '') {
  const assigneeType = document.getElementById('asset-assignee-type').value;
  const assigneeSelect = document.getElementById('asset-assignee');
  const options = assigneeType === 'Employee'
    ? DEMO_EMPLOYEES
    : clients.filter((client) => !client.isArchived);

  assigneeSelect.replaceChildren(
    createElement('option', '', `Select a ${assigneeType.toLowerCase()}`)
  );
  assigneeSelect.options[0].value = '';
  const selectedClient = assigneeType === 'Client' && selectedId
    ? clients.find((client) => client.id === selectedId)
    : null;
  const assignees = selectedClient && selectedClient.isArchived
    ? [...options, selectedClient]
    : options;
  assignees.forEach((assignee) => {
    const option = createElement('option', '', assignee.name);
    option.value = assignee.id;
    assigneeSelect.append(option);
  });
  assigneeSelect.value = selectedId;
}

function openAssetForm(assetId = null) {
  navigateToModule('assets');
  clearAssetFormErrors();

  const form = document.getElementById('asset-form');
  const dialog = document.getElementById('asset-form-dialog');
  const heading = document.getElementById('asset-form-heading');
  const submitButton = document.getElementById('asset-form-submit');
  if (!form || !dialog || !heading || !submitButton) {
    throw new Error('Asset form could not be opened because required elements are missing.');
  }

  form.reset();
  document.getElementById('asset-record-id').value = '';
  document.getElementById('asset-assignee-type').value = 'Client';
  document.getElementById('asset-status').value = 'In Use';
  renderAssetAssigneeOptions();
  heading.textContent = assetId ? 'Edit Asset' : 'Add Asset';
  submitButton.textContent = assetId ? 'Save Changes' : 'Add Asset';

  if (assetId) {
    const asset = assets.find((item) => item.assetId === assetId);
    if (!asset) {
      showAssetFeedback('That asset could not be found. Refresh the list and try again.', 'warning');
      renderAssetManagement();
      return;
    }

    document.getElementById('asset-record-id').value = asset.assetId;
    document.getElementById('asset-id').value = asset.assetId;
    document.getElementById('asset-name').value = asset.assetName;
    document.getElementById('asset-type').value = asset.assetType;
    document.getElementById('asset-serial-number').value = asset.serialNumber;
    document.getElementById('asset-assignee-type').value = asset.assignedToType;
    renderAssetAssigneeOptions(asset.assignedToId);
    document.getElementById('asset-status').value = asset.status;
    document.getElementById('asset-purchase-date').value = asset.purchaseDate;
    document.getElementById('asset-warranty-end-date').value = asset.warrantyEndDate || '';
  }

  if (!dialog.open) {
    dialog.showModal();
  }
  document.getElementById('asset-id').focus();
}

function handleAssetFormSubmit(event) {
  event.preventDefault();
  clearAssetFormErrors();

  const details = {
    assetId: document.getElementById('asset-id').value,
    assetName: document.getElementById('asset-name').value,
    assetType: document.getElementById('asset-type').value,
    serialNumber: document.getElementById('asset-serial-number').value,
    assignedToType: document.getElementById('asset-assignee-type').value,
    assignedToId: document.getElementById('asset-assignee').value,
    status: document.getElementById('asset-status').value,
    purchaseDate: document.getElementById('asset-purchase-date').value,
    warrantyEndDate: document.getElementById('asset-warranty-end-date').value
  };
  const originalAssetId = document.getElementById('asset-record-id').value;
  const validationErrors = validateAssetDetails(details, originalAssetId);

  if (validationErrors.length > 0) {
    displayAssetFormErrors(validationErrors);
    return;
  }

  const existingIndex = originalAssetId
    ? assets.findIndex((asset) => asset.assetId === originalAssetId)
    : -1;
  if (originalAssetId && existingIndex < 0) {
    displayAssetFormErrors([
      { field: 'asset-id', message: 'This asset no longer exists. Close this form and refresh the list.' }
    ]);
    return;
  }

  const asset = {
    assetId: details.assetId.trim(),
    assetName: details.assetName.trim(),
    assetType: details.assetType,
    serialNumber: details.serialNumber.trim(),
    assignedToType: details.assignedToType,
    assignedToId: details.assignedToId,
    status: details.status,
    purchaseDate: details.purchaseDate,
    warrantyEndDate: details.warrantyEndDate || null
  };

  if (existingIndex >= 0) {
    assets.splice(existingIndex, 1, asset);
  } else {
    assets.unshift(asset);
  }

  document.getElementById('asset-form-dialog').close();
  finishAssetChange(existingIndex >= 0
    ? `${asset.assetId} was updated.`
    : `${asset.assetId} was added.`);
}

function deleteAsset(assetId) {
  const assetIndex = assets.findIndex((item) => item.assetId === assetId);
  if (assetIndex < 0) {
    showAssetFeedback('That asset could not be found. Refresh the list and try again.', 'warning');
    renderAssetManagement();
    return;
  }

  const asset = assets[assetIndex];
  if (!window.confirm(`Delete ${asset.assetId} — "${asset.assetName}"? This cannot be undone.`)) {
    return;
  }

  assets.splice(assetIndex, 1);
  finishAssetChange(`${asset.assetId} was deleted.`);
}

function handleAssetTableClick(event) {
  const button = event.target.closest('button[data-asset-action]');
  if (!button) {
    return;
  }

  const assetId = button.dataset.assetId;
  if (button.dataset.assetAction === 'edit') {
    openAssetForm(assetId);
  } else if (button.dataset.assetAction === 'delete') {
    deleteAsset(assetId);
  }
}

function showTicketFeedback(message, type = 'success') {
  ticketFeedback = { message, type };
}

function recordTicketActivity(description) {
  recentActivity.unshift({ description, occurredAt: getTodayDate() });
  recentActivity.splice(8);
}

function generateTicketId() {
  const highestNumber = tickets.reduce((highest, ticket) => {
    const match = /^TKT-(\d+)$/.exec(ticket.id);
    return match ? Math.max(highest, Number(match[1])) : highest;
  }, 1000);

  let nextNumber = highestNumber + 1;
  let candidate = `TKT-${nextNumber}`;
  const existingIds = new Set(tickets.map((ticket) => ticket.id));

  while (existingIds.has(candidate)) {
    nextNumber += 1;
    candidate = `TKT-${nextNumber}`;
  }

  return candidate;
}

function validateTicketDetails(details) {
  const errors = [];
  const title = String(details.title || '').trim();
  const description = String(details.description || '').trim();

  if (title.length < 3 || title.length > 120) {
    errors.push({ field: 'ticket-title', message: 'Enter a title between 3 and 120 characters.' });
  }
  if (description.length < 10 || description.length > 1200) {
    errors.push({ field: 'ticket-description', message: 'Enter a description between 10 and 1,200 characters.' });
  }
  if (!details.clientId) {
    errors.push({ field: 'ticket-client', message: 'Select a client.' });
  }
  if (!TICKET_CATEGORIES.includes(details.category)) {
    errors.push({ field: 'ticket-category', message: 'Choose a ticket category.' });
  }
  if (!TICKET_PRIORITIES.includes(details.priority)) {
    errors.push({ field: 'ticket-priority', message: 'Choose a valid priority.' });
  }
  if (!TICKET_STATUSES.includes(details.status)) {
    errors.push({ field: 'ticket-status', message: 'Choose a valid status.' });
  }
  if (String(details.assignedTechnician || '').length > 80) {
    errors.push({ field: 'ticket-technician', message: 'Technician name must be 80 characters or fewer.' });
  }

  return errors;
}

function createTicketRecord(details, existingTicket = null) {
  const now = new Date();
  const status = details.status;
  const resolvedAt = status === 'Resolved'
    ? existingTicket && existingTicket.status === 'Resolved' && existingTicket.resolvedAt
      ? existingTicket.resolvedAt
      : getTodayDate()
    : null;
  const firstRespondedAt = existingTicket && existingTicket.firstRespondedAt
    ? existingTicket.firstRespondedAt
    : status !== 'Open' && (!existingTicket || existingTicket.status === 'Open')
      ? now.toISOString()
      : null;

  return {
    id: existingTicket ? existingTicket.id : generateTicketId(),
    title: details.title.trim(),
    description: details.description.trim(),
    clientId: details.clientId,
    category: details.category,
    priority: details.priority,
    status,
    assignedTechnician: details.assignedTechnician || '',
    createdAt: existingTicket ? existingTicket.createdAt : getTodayDate(),
    createdAtTimestamp: existingTicket
      ? existingTicket.createdAtTimestamp
      : now.toISOString(),
    firstRespondedAt,
    resolvedAt
  };
}

function clearTicketFormErrors() {
  const errorContainer = document.getElementById('ticket-form-error');
  errorContainer.replaceChildren();
  errorContainer.hidden = true;

  document.querySelectorAll('#ticket-form input, #ticket-form select, #ticket-form textarea')
    .forEach((field) => field.removeAttribute('aria-invalid'));
}

function displayTicketFormErrors(errors) {
  const errorContainer = document.getElementById('ticket-form-error');
  const errorList = createElement('ul');

  errors.forEach((error) => {
    errorList.append(createElement('li', '', error.message));
    const field = document.getElementById(error.field);
    if (field) {
      field.setAttribute('aria-invalid', 'true');
    }
  });

  errorContainer.replaceChildren(errorList);
  errorContainer.hidden = false;
  const firstInvalidField = document.getElementById(errors[0].field);
  if (firstInvalidField) {
    firstInvalidField.focus();
  }
}

function ensureSelectOption(select, value, label) {
  const existingOption = Array.from(select.options).find((option) => option.value === value);
  if (existingOption) {
    return;
  }

  const option = createElement('option', '', label);
  option.value = value;
  select.append(option);
}

function openTicketForm(ticketId = null) {
  if (!currentDemoSession) {
    setAuthFeedback('Sign in to a demo role before creating or managing tickets.', 'warning');
    navigateToModule('account');
    return;
  }
  if (ticketId && isClientRole()) {
    showTicketFeedback('Client demo profiles can view tickets but cannot edit or delete them.');
    renderTicketManagement();
    return;
  }

  navigateToModule('tickets');
  clearTicketFormErrors();

  const form = document.getElementById('ticket-form');
  const dialog = document.getElementById('ticket-form-dialog');
  const heading = document.getElementById('ticket-form-heading');
  const submitButton = document.getElementById('ticket-form-submit');
  const resolutionNote = document.getElementById('ticket-resolution-note');

  if (!form || !dialog || !heading || !submitButton || !resolutionNote) {
    throw new Error('Ticket form could not be opened because required elements are missing.');
  }

  form.reset();
  document.getElementById('ticket-record-id').value = '';
  heading.textContent = ticketId ? 'Edit Ticket' : 'Create Ticket';
  submitButton.textContent = ticketId ? 'Save Changes' : 'Create Ticket';
  document.getElementById('ticket-status').value = 'Open';
  document.getElementById('ticket-priority').value = 'Medium';

  if (ticketId) {
    const ticket = tickets.find((item) => item.id === ticketId);
    if (!ticket) {
      showTicketFeedback('That ticket could not be found. Refresh the list and try again.', 'warning');
      renderTicketManagement();
      return;
    }

    ensureSelectOption(document.getElementById('ticket-client'), ticket.clientId, getClientName(ticket.clientId));
    ensureSelectOption(document.getElementById('ticket-technician'), ticket.assignedTechnician, ticket.assignedTechnician);
    document.getElementById('ticket-record-id').value = ticket.id;
    document.getElementById('ticket-title').value = ticket.title;
    document.getElementById('ticket-description').value = ticket.description;
    document.getElementById('ticket-category').value = ticket.category || 'Other / Unclassified';
    document.getElementById('ticket-client').value = ticket.clientId;
    document.getElementById('ticket-priority').value = ticket.priority;
    document.getElementById('ticket-status').value = ticket.status;
    document.getElementById('ticket-technician').value = ticket.assignedTechnician;
    resolutionNote.textContent = ticket.resolvedAt
      ? `Resolved on ${createDateElement(ticket.resolvedAt).textContent}. Changing the status from Resolved will clear this date.`
      : 'A resolution date is added automatically when status is Resolved.';
  } else {
    document.getElementById('ticket-category').value = '';
    document.getElementById('ticket-client').value = isClientRole() ? getCurrentDemoClientId() : '';
    document.getElementById('ticket-technician').value = '';
    resolutionNote.textContent = 'A resolution date is added automatically when status is Resolved.';
  }

  if (!dialog.open) {
    dialog.showModal();
  }
  document.getElementById('ticket-title').focus();
}

function appendTicketDetail(container, label, value, valueElement = null) {
  container.append(createElement('dt', '', label));
  const description = createElement('dd');
  if (valueElement) {
    description.append(valueElement);
  } else {
    description.textContent = value;
  }
  container.append(description);
}

function openTicketDetails(ticketId) {
  const ticket = tickets.find((item) => item.id === ticketId);
  if (!ticket || (isClientRole() && ticket.clientId !== getCurrentDemoClientId())) {
    showTicketFeedback('That ticket could not be found. Refresh the list and try again.', 'warning');
    renderTicketManagement();
    return;
  }

  activeTicketDetailsId = ticket.id;
  document.getElementById('ticket-details-id').textContent = ticket.id;

  const detailsList = document.getElementById('ticket-details-list');
  detailsList.replaceChildren();
  appendTicketDetail(detailsList, 'Title', ticket.title);
  appendTicketDetail(detailsList, 'Description', ticket.description);
  appendTicketDetail(detailsList, 'Client', getClientName(ticket.clientId));
  appendTicketDetail(detailsList, 'Category', ticket.category || 'Other / Unclassified');
  appendTicketDetail(detailsList, 'Priority', '', createBadge(ticket.priority, 'priority'));
  appendTicketDetail(detailsList, 'Status', '', createBadge(ticket.status, 'status'));
  appendTicketDetail(detailsList, 'Assigned technician', ticket.assignedTechnician || 'Unassigned');
  appendTicketDetail(detailsList, 'Created date', '', createDateElement(ticket.createdAt));
  appendTicketDetail(
    detailsList,
    'Sample response target',
    '',
    createTicketSlaIndicator(ticket)
  );
  appendTicketDetail(
    detailsList,
    'Resolved date',
    ticket.resolvedAt ? '' : 'Not resolved',
    ticket.resolvedAt ? createDateElement(ticket.resolvedAt) : null
  );
  document.getElementById('ticket-details-edit').hidden = isClientRole();

  const dialog = document.getElementById('ticket-details-dialog');
  if (!dialog.open) {
    dialog.showModal();
  }
}

function handleTicketFormSubmit(event) {
  event.preventDefault();
  clearTicketFormErrors();

  const details = {
    title: document.getElementById('ticket-title').value,
    description: document.getElementById('ticket-description').value,
    category: document.getElementById('ticket-category').value,
    clientId: isClientRole()
      ? getCurrentDemoClientId()
      : document.getElementById('ticket-client').value,
    priority: document.getElementById('ticket-priority').value,
    status: document.getElementById('ticket-status').value,
    assignedTechnician: document.getElementById('ticket-technician').value
  };
  const validationErrors = validateTicketDetails(details);

  if (validationErrors.length > 0) {
    displayTicketFormErrors(validationErrors);
    return;
  }

  const currentId = document.getElementById('ticket-record-id').value;
  if (isClientRole() && currentId) {
    displayTicketFormErrors([
      { field: 'ticket-title', message: 'Client demo profiles can create tickets but cannot edit existing tickets.' }
    ]);
    return;
  }
  const existingIndex = currentId
    ? tickets.findIndex((ticket) => ticket.id === currentId)
    : -1;

  if (currentId && existingIndex < 0) {
    displayTicketFormErrors([
      { field: 'ticket-title', message: 'This ticket no longer exists. Close this form and refresh the list.' }
    ]);
    return;
  }

  const existingTicket = existingIndex >= 0 ? tickets[existingIndex] : null;
  const ticket = createTicketRecord(details, existingTicket);

  if (existingTicket) {
    tickets.splice(existingIndex, 1, ticket);
    recordTicketActivity(`${ticket.id} was updated.`);
    if (existingTicket.status !== ticket.status) {
      addDemoNotification('ticket-status', ticket.id, existingTicket.status, ticket.status);
    }
  } else {
    tickets.unshift(ticket);
    recordTicketActivity(`${ticket.id} was created.`);
    addDemoNotification('ticket-created', ticket.id);
  }

  document.getElementById('ticket-form-dialog').close();
  finishTicketChange(existingTicket ? `${ticket.id} was updated.` : `${ticket.id} was created.`);
}

function finishTicketChange(successMessage) {
  const saved = saveTickets();
  showTicketFeedback(
    saved ? successMessage : ticketPersistenceNotice,
    saved ? 'success' : 'warning'
  );
  renderAllModules();
}

function deleteTicket(ticketId) {
  if (!currentDemoSession || isClientRole()) {
    showTicketFeedback(
      currentDemoSession
        ? 'Client demo profiles can create and view tickets but cannot delete them.'
        : 'Sign in to a demo role before managing tickets.',
      'warning'
    );
    renderTicketManagement();
    return;
  }

  const ticketIndex = tickets.findIndex((item) => item.id === ticketId);
  if (ticketIndex < 0) {
    showTicketFeedback('That ticket could not be found. Refresh the list and try again.', 'warning');
    renderTicketManagement();
    return;
  }

  const ticket = tickets[ticketIndex];
  const confirmed = window.confirm(`Delete ${ticket.id} — "${ticket.title}"? This cannot be undone.`);
  if (!confirmed) {
    return;
  }

  tickets.splice(ticketIndex, 1);
  recordTicketActivity(`${ticket.id} was deleted.`);
  finishTicketChange(`${ticket.id} was deleted.`);
}

function handleTicketTableClick(event) {
  const button = event.target.closest('button[data-ticket-action]');
  if (!button) {
    return;
  }

  const ticketId = button.dataset.ticketId;
  if (isClientRole() && button.dataset.ticketAction !== 'view') {
    showTicketFeedback('Client demo profiles can create and view tickets but cannot edit or delete them.', 'warning');
    renderTicketFeedback();
    return;
  }
  switch (button.dataset.ticketAction) {
    case 'view':
      openTicketDetails(ticketId);
      break;
    case 'edit':
      openTicketForm(ticketId);
      break;
    case 'delete':
      deleteTicket(ticketId);
      break;
  }
}

function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, (m) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[m]));
}

function renderModuleAccessState(section, moduleName, hasAccess, role) {
  let restrictedEl = section.querySelector(':scope > .module-access-restricted');

  if (!hasAccess) {
    if (!restrictedEl) {
      restrictedEl = document.createElement('div');
      restrictedEl.className = 'module-access-restricted';
      restrictedEl.setAttribute('role', 'alert');
      section.prepend(restrictedEl);
    }

    const heading = section.querySelector('h2');
    const moduleTitle = heading ? heading.textContent.trim() : moduleName;
    restrictedEl.innerHTML = `
      <div class="access-restricted-card">
        <div class="access-restricted-icon" aria-hidden="true">🔒</div>
        <h3>Access Restricted</h3>
        <p>The <strong>${escapeHtml(role)}</strong> demo role does not have permission to view or manage <strong>${escapeHtml(moduleTitle)}</strong>.</p>
        <p class="access-restricted-sub">Switch to an authorized demo role below or visit Demo Account to adjust role permissions.</p>
        <div class="access-restricted-actions">
          <button type="button" class="button" data-switch-role="Admin">Sign in as Admin</button>
          <button type="button" class="secondary-button" data-switch-role="Technician">Sign in as Technician</button>
          <button type="button" class="secondary-button" data-goto-module="account">Go to Demo Account</button>
        </div>
      </div>
    `;

    restrictedEl.querySelectorAll('button[data-switch-role]').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyDemoRole(btn.dataset.switchRole);
        navigateToModule(moduleName, false);
      });
    });
    restrictedEl.querySelector('button[data-goto-module]')?.addEventListener('click', () => {
      navigateToModule('account');
    });

    restrictedEl.hidden = false;

    Array.from(section.children).forEach((child) => {
      if (child !== restrictedEl && !child.classList.contains('role-module-notice')) {
        if (!child.hidden) {
          child.dataset.accessHidden = 'true';
          child.hidden = true;
        }
      }
    });
  } else {
    if (restrictedEl) {
      restrictedEl.hidden = true;
    }
    Array.from(section.children).forEach((child) => {
      if (child !== restrictedEl) {
        if (child.dataset.accessHidden === 'true') {
          child.hidden = false;
          delete child.dataset.accessHidden;
        }
      }
    });
  }
}

function applyDemoRole(roleName) {
  if (roleName === 'Guest' || roleName === 'Public') {
    try {
      window.sessionStorage.setItem(DEMO_SESSION_STORAGE_KEY, JSON.stringify({ name: 'Guest', role: roleName }));
    } catch (e) {}
    currentDemoSession = null;
    currentUnauthenticatedRole = roleName;
  } else if (DEMO_ACCOUNTS[roleName]) {
    const demo = DEMO_ACCOUNTS[roleName];
    currentUnauthenticatedRole = 'Guest';
    startDemoSession({ name: demo.name, role: roleName }, `Switched to ${roleName} demo profile.`);
}
  applyRoleInterface();
  renderAllModules();
  const activeSection = Array.from(document.querySelectorAll('[data-module-section]')).find((s) => !s.hidden);
  if (activeSection) {
    navigateToModule(activeSection.dataset.moduleSection, false);
  }
}

function navigateToModule(moduleName, updateHistory = true) {
  const section = Array.from(document.querySelectorAll('[data-module-section]'))
    .find((item) => item.dataset.moduleSection === moduleName);
  if (!section) {
    return;
  }

  // Show only the selected module section
  document.querySelectorAll('[data-module-section]').forEach((item) => {
    item.hidden = item !== section;
  });

  // Update navigation menu aria-current
  document.querySelectorAll('[data-module-nav]').forEach((link) => {
    if (link.dataset.moduleNav === moduleName) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  // Update page heading
  const heading = section.querySelector('h2');
  const pageTitle = document.getElementById('page-title');
  if (heading && pageTitle) {
    pageTitle.textContent = heading.textContent;
  }

  if (updateHistory && window.location.hash !== `#${section.id}`) {
    window.history.pushState(null, '', `#${section.id}`);
  }

  // Handle role-based access in-section without redirecting to dashboard
  const hasAccess = hasModuleAccess(moduleName);
  const role = currentDemoSession ? currentDemoSession.role : 'Guest';
  renderModuleAccessState(section, moduleName, hasAccess, role);

  closeUserMenu();
  setMobileNavigationOpen(false);
}

function renderModuleFromHash() {
  const requestedId = window.location.hash.slice(1);
  const section = Array.from(document.querySelectorAll('[data-module-section]'))
    .find((item) => item.id === requestedId);
  navigateToModule(section ? section.dataset.moduleSection : 'dashboard', false);
}

function findGlobalSearchTarget(query) {
  const searchText = query.trim().toLowerCase();
  const candidates = [
    {
      module: 'services',
      inputId: 'service-search',
      records: services.map((service) => `${service.name} ${service.description} ${service.category}`)
    },
    {
      module: 'tickets',
      inputId: 'ticket-search',
      records: getTicketsVisibleToCurrentRole().map((ticket) => `${ticket.id} ${ticket.title}`)
    },
    {
      module: 'requests',
      inputId: 'service-request-search',
      records: getServiceRequestsVisibleToCurrentRole().map((request) => {
        const client = clients.find((item) => item.id === request.clientId);
        const service = getServiceById(request.serviceId);
        return `${request.id} ${client ? client.name : request.clientId} ${
          service ? service.name : request.serviceId
        } ${request.description}`;
      })
    },
    {
      module: 'assets',
      inputId: 'asset-search',
      records: assets.map((asset) => [
        asset.assetId,
        asset.assetName,
        asset.assetType,
        asset.serialNumber,
        asset.assignedToType,
        getAssetAssigneeName(asset)
      ].join(' '))
    },
    {
      module: 'clients',
      inputId: 'client-search',
      records: clients.map((client) => [
        client.id,
        client.name,
        client.company,
        client.email,
        client.phone,
        client.address
      ].join(' '))
    },
    {
      module: 'knowledge',
      inputId: 'knowledge-search',
      records: knowledgeArticles.map((article) => `${article.title} ${article.content}`)
    }
  ];
  const matches = candidates.filter((candidate) => (
    hasModuleAccess(candidate.module)
    && candidate.records.some((record) => record.toLowerCase().includes(searchText))
  ));
  const activeSection = document.querySelector('[data-module-section]:not([hidden])');
  const currentModule = activeSection ? activeSection.dataset.moduleSection : '';

  return matches.find((candidate) => candidate.module === currentModule) || matches[0] || null;
}

function resetGlobalSearchFilters(moduleName) {
  const filterIds = {
    services: ['service-category-filter'],
    tickets: ['ticket-status-filter', 'ticket-priority-filter'],
    requests: ['service-request-status-filter'],
    assets: ['asset-status-filter'],
    clients: ['client-state-filter'],
    knowledge: ['knowledge-category-filter']
  };

  (filterIds[moduleName] || []).forEach((id) => {
    document.getElementById(id).value = '';
  });
}

function handleGlobalSearchSubmit(event) {
  event.preventDefault();
  const input = document.getElementById('global-search-input');
  const query = input.value.trim();

  if (!query) {
    setRoleAccessFeedback('Enter a search term.', 'warning');
    input.focus();
    return;
  }

  const target = findGlobalSearchTarget(query);
  if (!target) {
    setRoleAccessFeedback('No matches were found in modules available to this demo role.', 'warning');
    return;
  }

  resetGlobalSearchFilters(target.module);
  const moduleSearch = document.getElementById(target.inputId);
  moduleSearch.value = query;
  navigateToModule(target.module);
  moduleSearch.dispatchEvent(new Event('input', { bubbles: true }));

  const moduleLabel = document.querySelector(`[data-module-nav="${target.module}"]`).textContent.trim();
  setRoleAccessFeedback(`Showing matches in ${moduleLabel}. Refine them with that module's filters.`, 'success');
}

function initializeGlobalSearch() {
  document.getElementById('global-search-form')
    .addEventListener('submit', handleGlobalSearchSubmit);
}

function setMobileNavigationOpen(isOpen) {
  const sidebar = document.querySelector('.sidebar');
  const toggle = document.getElementById('mobile-navigation-toggle');
  if (!sidebar || !toggle) {
    return;
  }

  sidebar.classList.toggle('is-open', isOpen);
  toggle.setAttribute('aria-expanded', String(isOpen));
  toggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
}

function initializeTicketManagement() {
  renderTicketFormOptions();
  renderSlaSettings();

  document.getElementById('sla-settings-form').addEventListener('submit', handleSlaSettingsSubmit);
  document.getElementById('sla-settings-form').addEventListener('input', (event) => {
    event.target.removeAttribute('aria-invalid');
  });
  document.getElementById('sla-target-reset').addEventListener('click', restoreDefaultSlaTargets);
  document.getElementById('ticket-filters').addEventListener('submit', (event) => {
    event.preventDefault();
  });
  document.getElementById('ticket-search').addEventListener('input', renderTicketManagement);
  document.getElementById('ticket-status-filter').addEventListener('change', renderTicketManagement);
  document.getElementById('ticket-priority-filter').addEventListener('change', renderTicketManagement);
  document.getElementById('ticket-table-body').addEventListener('click', handleTicketTableClick);
  document.getElementById('ticket-form').addEventListener('submit', handleTicketFormSubmit);

  document.getElementById('new-ticket-button').addEventListener('click', () => openTicketForm());
  document.getElementById('create-ticket-button').addEventListener('click', () => openTicketForm());
  document.getElementById('ticket-form-close').addEventListener('click', () => {
    document.getElementById('ticket-form-dialog').close();
  });
  document.getElementById('ticket-form-cancel').addEventListener('click', () => {
    document.getElementById('ticket-form-dialog').close();
  });
  document.getElementById('ticket-details-close').addEventListener('click', () => {
    document.getElementById('ticket-details-dialog').close();
  });
  document.getElementById('ticket-details-edit').addEventListener('click', () => {
    const ticketId = activeTicketDetailsId;
    document.getElementById('ticket-details-dialog').close();
    if (ticketId) {
      openTicketForm(ticketId);
    }
  });
}

function initializeServiceCatalog() {
  document.getElementById('service-filters').addEventListener('submit', (event) => {
    event.preventDefault();
  });
  document.getElementById('service-search').addEventListener('input', renderServiceCatalog);
  document.getElementById('service-category-filter').addEventListener('change', renderServiceCatalog);
  document.getElementById('service-catalog-grid').addEventListener('click', handleServiceCatalogClick);
  document.getElementById('service-details-close').addEventListener('click', () => {
    document.getElementById('service-details-dialog').close();
  });
  document.getElementById('service-details-request').addEventListener('click', () => {
    const serviceId = selectedServiceDetailsId;
    document.getElementById('service-details-dialog').close();
    if (serviceId) {
      openServiceRequest(serviceId);
    }
  });
}

function initializeServiceRequests() {
  clearServiceRequestErrors();
  renderServiceRequestOptions();
  document.getElementById('service-request-form').addEventListener('submit', handleServiceRequestSubmit);
  document.getElementById('service-request-filters').addEventListener('submit', (event) => {
    event.preventDefault();
  });
  document.getElementById('service-request-search').addEventListener('input', renderServiceRequestTable);
  document.getElementById('service-request-status-filter').addEventListener('change', renderServiceRequestTable);
  document.getElementById('service-request-table-body').addEventListener('click', handleServiceRequestTableClick);
  document.getElementById('service-request-details-close').addEventListener('click', () => {
    document.getElementById('service-request-details-dialog').close();
  });
  document.getElementById('service-request-status-save').addEventListener('click', saveServiceRequestStatus);
}

function initializeAssetManagement() {
  renderAssetAssigneeOptions();
  document.getElementById('asset-filters').addEventListener('submit', (event) => {
    event.preventDefault();
  });
  document.getElementById('asset-search').addEventListener('input', renderAssetManagement);
  document.getElementById('asset-status-filter').addEventListener('change', renderAssetManagement);
  document.getElementById('asset-table-body').addEventListener('click', handleAssetTableClick);
  document.getElementById('asset-form').addEventListener('submit', handleAssetFormSubmit);
  document.getElementById('asset-assignee-type').addEventListener('change', () => {
    renderAssetAssigneeOptions();
  });
  document.getElementById('new-asset-button').addEventListener('click', () => openAssetForm());
  document.getElementById('asset-form-close').addEventListener('click', () => {
    document.getElementById('asset-form-dialog').close();
  });
  document.getElementById('asset-form-cancel').addEventListener('click', () => {
    document.getElementById('asset-form-dialog').close();
  });
}

function initializeClientManagement() {
  document.getElementById('client-filters').addEventListener('submit', (event) => {
    event.preventDefault();
  });
  document.getElementById('client-search').addEventListener('input', renderClientManagement);
  document.getElementById('client-state-filter').addEventListener('change', renderClientManagement);
  document.getElementById('client-table-body').addEventListener('click', handleClientTableClick);
  document.getElementById('client-form').addEventListener('submit', handleClientFormSubmit);
  document.getElementById('new-client-button').addEventListener('click', () => openClientForm());
  document.getElementById('client-form-close').addEventListener('click', () => {
    document.getElementById('client-form-dialog').close();
  });
  document.getElementById('client-form-cancel').addEventListener('click', () => {
    document.getElementById('client-form-dialog').close();
  });
  document.getElementById('client-details-close').addEventListener('click', () => {
    document.getElementById('client-details-dialog').close();
  });
  document.getElementById('client-details-edit').addEventListener('click', () => {
    const clientId = activeClientDetailsId;
    document.getElementById('client-details-dialog').close();
    if (clientId) {
      openClientForm(clientId);
    }
  });
}

function initializeKnowledgeBase() {
  const categoryFilter = document.getElementById('knowledge-category-filter');
  const categories = [...new Set(knowledgeArticles.map((article) => article.category))].sort();
  categories.forEach((category) => {
    const option = createElement('option', '', category);
    option.value = category;
    categoryFilter.append(option);
  });

  document.getElementById('knowledge-filters').addEventListener('submit', (event) => {
    event.preventDefault();
  });
  document.getElementById('knowledge-search').addEventListener('input', renderKnowledgeBase);
  categoryFilter.addEventListener('change', renderKnowledgeBase);
  document.getElementById('knowledge-article-grid').addEventListener('click', handleKnowledgeArticleClick);
  document.getElementById('knowledge-details-close').addEventListener('click', () => {
    document.getElementById('knowledge-details-dialog').close();
  });
}

function initializeNavigation() {
  document.querySelectorAll('[data-module-nav]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      navigateToModule(link.dataset.moduleNav);
    });
  });

  document.querySelector('.brand').addEventListener('click', (event) => {
    event.preventDefault();
    navigateToModule('dashboard');
  });

  window.addEventListener('popstate', renderModuleFromHash);
  window.addEventListener('hashchange', renderModuleFromHash);
  document.getElementById('mobile-navigation-toggle').addEventListener('click', () => {
    const isOpen = document.getElementById('mobile-navigation-toggle').getAttribute('aria-expanded') === 'true';
    setMobileNavigationOpen(!isOpen);
  });

  document.addEventListener('click', (event) => {
    const sidebar = document.querySelector('.sidebar');
    const toggle = document.getElementById('mobile-navigation-toggle');
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    if (isOpen && !sidebar.contains(event.target) && !toggle.contains(event.target)) {
      setMobileNavigationOpen(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      setMobileNavigationOpen(false);
      closeUserMenu();
      setNotificationPanelOpen(false);
    }
  });

  renderModuleFromHash();
}

function initializeDemoDataReset() {
  const resetBtn = document.getElementById('reset-demo-data-button');
  const feedbackEl = document.getElementById('reset-data-feedback');
  if (!resetBtn) return;

  resetBtn.addEventListener('click', () => {
    const confirmed = window.confirm('Are you sure you want to restore default demo data? All local edits will be reset.');
    if (!confirmed) return;

    try {
      window.localStorage.removeItem(TICKET_STORAGE_KEY);
      window.localStorage.removeItem(SERVICE_REQUEST_STORAGE_KEY);
      window.localStorage.removeItem(CLIENT_STORAGE_KEY);
      window.localStorage.removeItem(ASSET_STORAGE_KEY);
      window.sessionStorage.removeItem(DEMO_SESSION_STORAGE_KEY);
    } catch (e) {
      console.warn('Storage clear error', e);
    }

    tickets = createDefaultTickets();
    serviceRequests = DEFAULT_SERVICE_REQUESTS.map((r) => ({ ...r }));
    clients = createDefaultClients();
    assets = createDefaultAssets();
    currentDemoSession = { name: DEMO_ACCOUNTS.Admin.name, role: 'Admin' };

    applyRoleInterface();
    renderAllModules();

    if (feedbackEl) {
      feedbackEl.textContent = 'Default demo data restored successfully.';
      feedbackEl.hidden = false;
      feedbackEl.className = 'reset-data-feedback reset-data-feedback--success';
      setTimeout(() => {
        feedbackEl.hidden = true;
      }, 5000);
    }
  });
}

function initializeApp() {
  if (appInitialized) {
    return;
  }
  appInitialized = true;
  initializeDemoDataReset();

  initializeTicketManagement();
  initializeServiceCatalog();
  initializeServiceRequests();
  initializeAssetManagement();
  initializeClientManagement();
  initializeKnowledgeBase();
  initializeReports();
  initializeNotificationCenter();
  initializeThemeToggle();
  initializeAuthentication();
  initializeGlobalSearch();
  initializeNavigation();
  renderAllModules();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeApp, { once: true });
} else {
  initializeApp();
}
