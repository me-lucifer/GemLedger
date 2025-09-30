'use client';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import type { Role } from "@/lib/users-data";
import { permissions as allPermissions } from '@/lib/users-data';
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/auth-context";
import { useToast } from "@/hooks/use-toast";


interface RolesAndPermissionsProps {
    roles: Role[];
    permissions: typeof allPermissions;
    onPermissionsChange: (roleId: string, permissionId: string, value: boolean) => void;
}

export function RolesAndPermissions({ roles, permissions, onPermissionsChange }: RolesAndPermissionsProps) {
    const { setRole } = useAuth();
    const { toast } = useToast();

    const handleImpersonate = (roleName: string) => {
        setRole(roleName);
        toast({
            title: `Impersonating ${roleName}`,
            description: `You now have the permissions of a ${roleName}.`,
        });
    }

    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {roles.map(role => (
                <Card key={role.id} className="rounded-2xl shadow-sm">
                    <CardHeader>
                        <CardTitle>{role.name}</CardTitle>
                        <CardDescription>{role.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <h4 className="font-medium">Permissions</h4>
                        <div className="space-y-3">
                            {permissions.map(permission => (
                                <div key={permission.id} className="flex items-center justify-between rounded-lg border p-3">
                                    <div className="space-y-0.5">
                                        <Label htmlFor={`${role.id}-${permission.id}`}>
                                            {permission.name}
                                        </Label>
                                         <p className="text-xs text-muted-foreground">
                                            {permission.description}
                                        </p>
                                    </div>
                                    <Switch
                                        id={`${role.id}-${permission.id}`}
                                        checked={role.permissions[permission.id]}
                                        onCheckedChange={(value) => onPermissionsChange(role.id, permission.id, value)}
                                    />
                                </div>
                            ))}
                        </div>
                    </CardContent>
                    <CardFooter>
                         <Button variant="outline" onClick={() => handleImpersonate(role.name)}>Impersonate Role</Button>
                    </CardFooter>
                </Card>
            ))}
        </div>
    );
}
