'use client';

import { useState } from 'react';
import {
  requests as initialRequests,
  movements as initialMovements,
  gemItems as allGemItems,
  toolItems as allToolItems,
  kits as allKits,
  type Request,
  type Movement,
  type Kit,
} from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function ApprovalsPage() {
  const [requests, setRequests] = useState<Request[]>(initialRequests);
  const [movements, setMovements] = useState<Movement[]>(initialMovements);
  const [selectedRequest, setSelectedRequest] = useState<Request | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [action, setAction] = useState<'Approve' | 'Reject'>('Approve');
  const [notes, setNotes] = useState('');
  const [assignedKitId, setAssignedKitId] = useState<string | undefined>();
  const { toast } = useToast();

  const allItems = [...allGemItems, ...allToolItems];

  const handleOpenDialog = (request: Request, selectedAction: 'Approve' | 'Reject') => {
    setSelectedRequest(request);
    setAction(selectedAction);
    setIsDialogOpen(true);
    setNotes('');
    setAssignedKitId(undefined);
  };

  const handleConfirmAction = () => {
    if (!selectedRequest) return;

    const newStatus = action === 'Approve' ? 'Approved' : 'Rejected';

    setRequests(prev =>
      prev.map(r => (r.id === selectedRequest.id ? { ...r, status: newStatus } : r))
    );

    if (action === 'Approve') {
      const item = allItems.find(i => i.id === selectedRequest.itemId);
      const newMovement: Movement = {
        id: `M${Date.now()}`,
        itemId: selectedRequest.itemId,
        itemType: item && 'species' in item ? 'Gem' : 'Tool',
        action: 'CheckOut',
        byUser: selectedRequest.requesterUser,
        role: selectedRequest.role,
        purpose: `Request Approval: ${selectedRequest.id}`,
        timestamp: new Date().toISOString(),
        notes: `Approved by faculty. ${notes}`,
      };
      setMovements(prev => [...prev, newMovement]);
    }
    
    toast({
      title: `Request ${newStatus}`,
      description: `The request from ${selectedRequest.requesterUser} has been ${newStatus.toLowerCase()}.`,
    });

    setIsDialogOpen(false);
  };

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


  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Approvals</h1>
        <p className="text-muted-foreground">
          Review and process student item requests.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Pending Requests</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Requester</TableHead>
                  <TableHead>Item</TableHead>
                  <TableHead>Needed On</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Notes</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {requests.length > 0 ? (
                  requests.map(req => (
                    <TableRow key={req.id}>
                      <TableCell>{req.requesterUser}</TableCell>
                      <TableCell>{getItemName(req.itemId)}</TableCell>
                      <TableCell>{format(new Date(req.neededOn), 'PPP')}</TableCell>
                      <TableCell>
                        <Badge variant={statusColors[req.status]}>{req.status}</Badge>
                      </TableCell>
                      <TableCell>{req.notes}</TableCell>
                      <TableCell className="text-right">
                        {req.status === 'Pending' && (
                          <div className="flex gap-2 justify-end">
                            <Button size="sm" onClick={() => handleOpenDialog(req, 'Approve')}>Approve</Button>
                            <Button size="sm" variant="destructive" onClick={() => handleOpenDialog(req, 'Reject')}>Reject</Button>
                          </div>
                        )}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} className="h-24 text-center">No pending requests.</TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{action} Request</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            {action === 'Approve' && (
               <div className="space-y-2">
                <Label htmlFor="assign-kit">Assign Kit (Optional)</Label>
                <Select onValueChange={setAssignedKitId} value={assignedKitId}>
                    <SelectTrigger id="assign-kit">
                        <SelectValue placeholder="Select a kit to assign" />
                    </SelectTrigger>
                    <SelectContent>
                        {allKits.map(kit => (
                            <SelectItem key={kit.id} value={kit.id}>{kit.name}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="action-notes">Notes</Label>
              <Textarea
                id="action-notes"
                placeholder={action === 'Approve' ? "e.g., Please handle with care." : "e.g., Item not available."}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button onClick={handleConfirmAction}>Confirm {action}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
