'use client';

import { useState } from 'react';
import {
  requests as initialRequests,
  gemItems,
  toolItems,
  locations,
  type Request,
} from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Package, Info } from 'lucide-react';

export default function MyRequestsPage() {
  const [requests, setRequests] = useState<Request[]>(initialRequests.filter(r => r.requesterUser.startsWith('student_user')));

  const allItems = [...gemItems, ...toolItems];
  
  const getItemName = (itemId: string) => {
    const item = allItems.find(i => i.id === itemId);
    if (!item) return 'Unknown Item';
    return 'variety' in item ? `${item.species} (${item.variety})` : item.name;
  };
  
  const statusColors: Record<Request['status'], 'default' | 'secondary' | 'destructive' | 'outline'> = {
    'Pending': 'secondary',
    'Approved': 'default',
    'Rejected': 'destructive',
    'Ready': 'outline',
    'PickedUp': 'outline',
    'Returned': 'outline'
  };

  const getPickupInfo = (request: Request) => {
    if (request.status !== 'Approved' && request.status !== 'Ready') return null;

    const item = allItems.find(i => i.id === request.itemId);
    if (!item) return null;

    const location = locations.find(l => l.id === item.currentLocationId);
    if (!location) return null;
    
    return `Pick up from: ${location.name} (Code: ${location.code})`;
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">My Requests</h1>
        <p className="text-muted-foreground">
          Track the status of your item requests.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Request History</CardTitle>
          <CardDescription>A log of all your past and present item requests.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item</TableHead>
                  <TableHead>Needed On</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Notes</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {requests.length > 0 ? (
                  requests.map(req => {
                    const pickupInfo = getPickupInfo(req);
                    return (
                        <TableRow key={req.id}>
                            <TableCell>{getItemName(req.itemId)}</TableCell>
                            <TableCell>{format(new Date(req.neededOn), 'PPP')}</TableCell>
                            <TableCell>
                                <Badge variant={statusColors[req.status]}>{req.status}</Badge>
                            </TableCell>
                            <TableCell>
                                {req.notes}
                                {pickupInfo && (
                                    <Alert className="mt-2">
                                        <Info className="h-4 w-4" />
                                        <AlertTitle>Pickup Information</AlertTitle>
                                        <AlertDescription>
                                            {pickupInfo}
                                        </AlertDescription>
                                    </Alert>
                                )}
                            </TableCell>
                        </TableRow>
                    );
                })
                ) : (
                  <TableRow>
                    <TableCell colSpan={4} className="h-24 text-center">You haven't made any requests yet.</TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
