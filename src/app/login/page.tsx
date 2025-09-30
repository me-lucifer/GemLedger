'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useAuth } from '@/contexts/auth-context';
import { GemIcon } from '@/components/icons';

const roles = [
  'Admin',
  'Inventory Manager',
  'Trainer/Faculty',
  'Student',
  'Lab Technician',
  'Auditor',
];

export default function LoginPage() {
  const [selectedRole, setSelectedRole] = useState('');
  const router = useRouter();
  const { setRole } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedRole) {
      setRole(selectedRole);
      router.push('/');
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-center">
            <div className="flex items-center gap-2">
                <GemIcon className="size-8 text-primary" />
                <span className="text-2xl font-semibold">
                    GemLedger
                </span>
            </div>
        </div>
        <Card className="rounded-2xl shadow-sm">
          <CardHeader>
            <CardTitle>Login</CardTitle>
            <CardDescription>
              Select a role to continue to your dashboard.
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="user@gemledger.com"
                  disabled
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" placeholder="********" disabled />
              </div>
              <div className="space-y-2">
                <Label htmlFor="role">Continue as:</Label>
                <Select onValueChange={setSelectedRole} value={selectedRole} required>
                  <SelectTrigger id="role">
                    <SelectValue placeholder="Select a role" />
                  </SelectTrigger>
                  <SelectContent>
                    {roles.map((role) => (
                      <SelectItem key={role} value={role}>
                        {role}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
            <CardFooter className="flex-col items-start gap-4">
              <Button type="submit" className="w-full" disabled={!selectedRole}>
                Enter
              </Button>
               <p className="text-xs text-muted-foreground text-center w-full">
                Demo mode: authentication mocked; data is local.
              </p>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
}
