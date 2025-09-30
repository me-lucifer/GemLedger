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
  Warehouse,
  Users,
  Database,
  MapPin,
  Tags,
  FileText,
  Book,
  ChevronsUpDown,
  Package,
  History,
  CheckCircle,
  Calendar,
  Hand,
  Wrench,
  Ticket,
  Scroll,
  ScanLine,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const allLinks = [
  // Common
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['Admin', 'Inventory Manager', 'Trainer/Faculty', 'Student', 'Lab Technician', 'Auditor'] },

  // Admin
  { href: '/users', label: 'Users & Roles', icon: Users, roles: ['Admin'] },
  { href: '/master-data', label: 'Master Data', icon: Database, roles: ['Admin'] },
  { href: '/locations', label: 'Locations', icon: MapPin, roles: ['Admin'] },
  { href: '/labels', label: 'Labels/IDs', icon: Tags, roles: ['Admin'] },
  { href: '/reports', label: 'Reports', icon: FileText, roles: ['Admin', 'Inventory Manager'] },


  // Inventory Manager
  { href: '/catalog', label: 'Catalog', icon: Book, roles: ['Inventory Manager', 'Trainer/Faculty', 'Student'] },
  { href: '/scan', label: 'Scan', icon: ScanLine, roles: ['Inventory Manager', 'Lab Technician'] },
  { href: '/check-out-in', label: 'Check-Out/In', icon: ChevronsUpDown, roles: ['Inventory Manager'] },
  { href: '/kits', label: 'Kits', icon: Package, roles: ['Inventory Manager'] },
  { href: '/movements', label: 'Movements', icon: History, roles: ['Inventory Manager', 'Admin'] },

  // Trainer/Faculty
  { href: '/sessions', label: 'Sessions', icon: Calendar, roles: ['Trainer/Faculty'] },
  { href: '/approvals', label: 'Approvals', icon: CheckCircle, roles: ['Trainer/Faculty'] },
  

  // Student
  { href: '/my-requests', label: 'My Requests', icon: Hand, roles: ['Student'] },

  // Lab Technician
  { href: '/tools', label: 'Tools & Calibration', icon: Wrench, roles: ['Lab Technician'] },
  { href: '/maintenance', label: 'Maintenance Tickets', icon: Ticket, roles: ['Lab Technician'] },

  // Auditor
  { href: '/audit-logs', label: 'Audit Logs', icon: Scroll, roles: ['Auditor'] },
  { href: '/read-only-reports', label: 'Read-only Reports', icon: FileText, roles: ['Auditor'] },

  // Fallback/Existing
  { href: '/tables', label: 'Tables', icon: Table, roles: [] }, // Kept for reference but hidden for now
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
          <SidebarMenuItem key={link.label}>
            <Link href={link.href} passHref>
              <SidebarMenuButton
                asChild
                isActive={pathname === link.href}
                tooltip={link.label}
              >
                <div>
                  <link.icon className="size-4" />
                  <span>{link.label}</span>
                </div>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarContent>
  );
}
