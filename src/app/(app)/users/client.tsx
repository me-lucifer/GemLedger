'use client';

import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { UsersTable } from './users-table';
import { RolesAndPermissions } from './roles-permissions';
import type { User, Role } from '@/lib/users-data';
import { permissions as allPermissions } from '@/lib/users-data';


interface UsersAndRolesClientProps {
    initialUsers: User[];
    initialRoles: Role[];
    permissions: typeof allPermissions;
}

export function UsersAndRolesClient({ initialUsers, initialRoles, permissions }: UsersAndRolesClientProps) {
    const [users, setUsers] = useState(initialUsers);
    const [roles, setRoles] = useState(initialRoles);

    const handlePermissionsChange = (roleId: string, permission: string, value: boolean) => {
        setRoles(currentRoles => currentRoles.map(role => {
            if (role.id === roleId) {
                const newPermissions = { ...role.permissions, [permission]: value };
                return { ...role, permissions: newPermissions };
            }
            return role;
        }));
    };

    return (
        <Tabs defaultValue="users">
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="users">Users</TabsTrigger>
                <TabsTrigger value="roles">Roles & Permissions</TabsTrigger>
            </TabsList>
            <TabsContent value="users">
                <UsersTable data={users} />
            </TabsContent>
            <TabsContent value="roles">
                <RolesAndPermissions roles={roles} permissions={permissions} onPermissionsChange={handlePermissionsChange} />
            </TabsContent>
        </Tabs>
    );
}
