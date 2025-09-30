export type User = {
    id: string;
    name: string;
    email: string;
    roles: string[];
    status: 'Active' | 'Inactive';
    lastActive: string;
};

export type Role = {
    id: string;
    name: string;
    description: string;
    permissions: Record<string, boolean>;
};

export type Permission = {
    id: 'ViewCatalog' | 'EditGem' | 'ApproveRequests' | 'ManageLocations' | 'ManageUsers' | 'ViewReports';
    name: string;
    description: string;
};

export const permissions: Permission[] = [
    { id: 'ViewCatalog', name: 'View Catalog', description: 'Can view gem and tool catalogs.' },
    { id: 'EditGem', name: 'Edit Gems', description: 'Can edit gem details and properties.' },
    { id: 'ApproveRequests', name: 'Approve Requests', description: 'Can approve or reject item requests.' },
    { id: 'ManageLocations', name: 'Manage Locations', description: 'Can add, edit, and delete locations.' },
    { id: 'ManageUsers', name: 'Manage Users', description: 'Can add, edit, and deactivate users.' },
    { id: 'ViewReports', name: 'View Reports', description: 'Can view all system reports.' },
];

const allPermissionsFalse = permissions.reduce((acc, p) => ({ ...acc, [p.id]: false }), {});

export const roles: Role[] = [
    {
        id: 'admin',
        name: 'Admin',
        description: 'Has all permissions and can manage system settings.',
        permissions: permissions.reduce((acc, p) => ({ ...acc, [p.id]: true }), {}),
    },
    {
        id: 'inventory_manager',
        name: 'Inventory Manager',
        description: 'Manages the gem and tool inventory.',
        permissions: { ...allPermissionsFalse, ViewCatalog: true, EditGem: true, ManageLocations: true, ViewReports: true },
    },
    {
        id: 'trainer_faculty',
        name: 'Trainer/Faculty',
        description: 'Manages courses and student requests.',
        permissions: { ...allPermissionsFalse, ViewCatalog: true, ApproveRequests: true },
    },
    {
        id: 'student',
        name: 'Student',
        description: 'Can view catalog and make requests.',
        permissions: { ...allPermissionsFalse, ViewCatalog: true },
    },
    {
        id: 'lab_technician',
        name: 'Lab Technician',
        description: 'Manages lab tools and maintenance.',
        permissions: { ...allPermissionsFalse, ViewCatalog: true },
    },
    {
        id: 'auditor',
        name: 'Auditor',
        description: 'Has read-only access to logs and reports.',
        permissions: { ...allPermissionsFalse, ViewReports: true },
    },
];

export const users: User[] = [
    { id: 'U001', name: 'Admin User', email: 'admin@gemledger.com', roles: ['Admin'], status: 'Active', lastActive: '2023-10-27' },
    { id: 'U002', name: 'Manager Mike', email: 'manager@gemledger.com', roles: ['Inventory Manager'], status: 'Active', lastActive: '2023-10-26' },
    { id: 'U003', name: 'Professor Plum', email: 'prof@gemledger.com', roles: ['Trainer/Faculty'], status: 'Active', lastActive: '2023-10-25' },
    { id: 'U004', name: 'Student Sarah', email: 'student@gemledger.com', roles: ['Student'], status: 'Active', lastActive: '2023-10-27' },
    { id: 'U005', name: 'Techie Tom', email: 'tech@gemledger.com', roles: ['Lab Technician'], status: 'Inactive', lastActive: '2023-09-15' },
    { id: 'U006', name: 'Auditor Audrey', email: 'auditor@gemledger.com', roles: ['Auditor'], status: 'Active', lastActive: '2023-10-20' },
];
