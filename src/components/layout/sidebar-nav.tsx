'use client';

import { GemIcon } from '@/components/icons';
import {
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar';
import { useAuth } from '@/contexts/auth-context';
import {
  LayoutDashboard,
  Table,
  User,
  BookUser,
  ScanSearch,
  School,
  ShieldCheck,
  Warehouse
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const allLinks = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard, roles: ['Admin', 'Inventory Manager', 'Trainer/Faculty', 'Student', 'Lab Technician', 'Auditor'] },
  { href: '/tables', label: 'Tables', icon: Table, roles: ['Admin', 'Inventory Manager'] },
  { href: '/profile', label: 'Profile', icon: User, roles: ['Admin', 'Inventory Manager', 'Trainer/Faculty', 'Student', 'Lab Technician', 'Auditor'] },
];


export function SidebarNav() {
  const pathname = usePathname();
  const { role } = useAuth();

  const links = allLinks.filter(link => link.roles.includes(role || ''));

  return (
    <SidebarContent>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <GemIcon className="size-6 text-sidebar-primary" />
          <span className="text-lg font-semibold text-sidebar-foreground">
            GemLedger
          </span>
        </div>
      </SidebarHeader>
      <SidebarMenu>
        {links.map((link) => (
          <SidebarMenuItem key={link.href}>
            <Link href={link.href} legacyBehavior passHref>
              <SidebarMenuButton
                isActive={pathname === link.href}
                tooltip={link.label}
              >
                <link.icon className="size-4" />
                <span>{link.label}</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarContent>
  );
}
