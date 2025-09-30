import { UsersAndRolesClient } from './client';
import { users, roles, permissions, type User, type Role } from '@/lib/users-data';

async function getData(): Promise<{ users: User[], roles: Role[], permissions: typeof permissions }> {
  // Fetch data from your API here.
  // For now, we'll use the sample data.
  return { users, roles, permissions };
}

export default async function UsersPage() {
  const { users, roles, permissions } = await getData();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Users &amp; Roles</h1>
        <p className="text-muted-foreground">
          Manage users, roles, and permissions for your organization.
        </p>
      </div>
      <UsersAndRolesClient initialUsers={users} initialRoles={roles} permissions={permissions} />
    </div>
  );
}
