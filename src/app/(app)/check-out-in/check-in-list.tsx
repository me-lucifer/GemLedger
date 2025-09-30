'use client';

import { useState } from 'react';
import type { CheckoutItem } from './page';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { format, isPast } from 'date-fns';

interface CheckInListProps {
  items: (CheckoutItem & { movement?: any })[];
  onCheckIn: (item: CheckoutItem, conditionNotes: string, isDamaged: boolean, isLost: boolean) => void;
}

export function CheckInList({ items, onCheckIn }: CheckInListProps) {
  const [selectedItem, setSelectedItem] = useState<CheckoutItem | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [conditionNotes, setConditionNotes] = useState('');
  const [isDamaged, setIsDamaged] = useState(false);
  const [isLost, setIsLost] = useState(false);

  const handleOpenDialog = (item: CheckoutItem) => {
    setSelectedItem(item);
    setIsDialogOpen(true);
    setConditionNotes('');
    setIsDamaged(false);
    setIsLost(false);
  };

  const handleConfirmCheckIn = () => {
    if (selectedItem) {
      onCheckIn(selectedItem, conditionNotes, isDamaged, isLost);
    }
    setIsDialogOpen(false);
  };
  
  return (
    <>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Code/Serial</TableHead>
              <TableHead>Name/Variety</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Due Date</TableHead>
              <TableHead>Purpose</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.length > 0 ? items.map(item => {
              const dueDate = item.movement?.dueDate ? new Date(item.movement.dueDate) : null;
              const isOverdue = dueDate ? isPast(dueDate) : false;

              return (
                <TableRow key={item.id}>
                  <TableCell>{'internalCode' in item ? item.internalCode : item.serial}</TableCell>
                  <TableCell>{item.itemType === 'Gem' ? item.variety : item.name}</TableCell>
                  <TableCell>{item.itemType}</TableCell>
                  <TableCell>
                    {dueDate ? (
                        <Badge variant={isOverdue ? 'destructive' : 'outline'}>{format(dueDate, 'PPP')}</Badge>
                    ) : 'N/A'}
                  </TableCell>
                  <TableCell>{item.movement?.purpose}</TableCell>
                  <TableCell className="text-right">
                    <Button size="sm" onClick={() => handleOpenDialog(item)}>Check-In</Button>
                  </TableCell>
                </TableRow>
              );
            }) : (
                <TableRow>
                    <TableCell colSpan={6} className="h-24 text-center">No items currently checked out.</TableCell>
                </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Check-In: {selectedItem?.name}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
             <div className="space-y-2">
                <Label htmlFor="condition-notes">Condition Notes</Label>
                <Textarea 
                    id="condition-notes"
                    placeholder="e.g., Minor scratches on surface."
                    value={conditionNotes}
                    onChange={(e) => setConditionNotes(e.target.value)}
                />
             </div>
             <div className="flex items-center space-x-2">
                <Checkbox id="damaged" checked={isDamaged} onCheckedChange={(checked) => setIsDamaged(!!checked)} />
                <Label htmlFor="damaged">Mark as Damaged</Label>
             </div>
             <div className="flex items-center space-x-2">
                <Checkbox id="lost" checked={isLost} onCheckedChange={(checked) => setIsLost(!!checked)} />
                <Label htmlFor="lost">Mark as Lost</Label>
             </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button onClick={handleConfirmCheckIn}>Confirm Check-In</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
