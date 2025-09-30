'use client';

import { useState } from 'react';
import {
  kits as initialKits,
  gemItems as allGemItems,
  toolItems as allToolItems,
  movements as allMovements,
  type Kit,
  type GemItem,
  type ToolItem,
  type Movement,
} from '@/lib/data';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { PlusCircle, X, Package, Search } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

type Item = GemItem | ToolItem;

function KitCard({
  kit,
  items,
  onCheckOut,
  onCheckIn,
}: {
  kit: Kit;
  items: Item[];
  onCheckOut: (kit: Kit, dueDate: Date | undefined, notes: string) => void;
  onCheckIn: (kit: Kit, notes: string) => void;
}) {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isCheckinOpen, setIsCheckinOpen] = useState(false);
  const [dueDate, setDueDate] = useState<Date | undefined>();
  const [notes, setNotes] = useState('');

  const handleCheckOut = () => {
    onCheckOut(kit, dueDate, notes);
    setIsCheckoutOpen(false);
    setDueDate(undefined);
    setNotes('');
  };

  const handleCheckIn = () => {
    onCheckIn(kit, notes);
    setIsCheckinOpen(false);
    setNotes('');
  };

  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle>{kit.name}</CardTitle>
            <CardDescription>{kit.purpose}</CardDescription>
          </div>
          <Badge variant={kit.status === 'Ready' ? 'secondary' : 'default'}>{kit.status}</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <h4 className="text-sm font-medium mb-2">Contents</h4>
        <div className="space-y-2">
          {items.map(item => (
            <div key={item.id} className="flex justify-between items-center text-sm p-2 bg-muted/50 rounded-md">
              <span>{'variety' in item ? `${item.species} (${item.variety})` : item.name}</span>
              <span className="text-muted-foreground">{'internalCode' in item ? item.internalCode : item.serial}</span>
            </div>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex justify-end gap-2">
        <Dialog open={isCheckinOpen} onOpenChange={setIsCheckinOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" disabled={kit.status !== 'CheckedOut'}>Check-In Kit</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Check-In: {kit.name}</DialogTitle>
            </DialogHeader>
            <div className="py-4 space-y-4">
              <Label htmlFor="checkin-notes">Condition Notes</Label>
              <Textarea id="checkin-notes" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Note any wear, tear, or missing items..."/>
            </div>
            <DialogFooter>
              <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
              <Button onClick={handleCheckIn}>Confirm Check-In</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog open={isCheckoutOpen} onOpenChange={setIsCheckoutOpen}>
          <DialogTrigger asChild>
             <Button disabled={kit.status !== 'Ready' && kit.status !== 'Assembled'}>Check-Out Kit</Button>
          </DialogTrigger>
           <DialogContent>
            <DialogHeader>
              <DialogTitle>Check-Out: {kit.name}</DialogTitle>
            </DialogHeader>
            <div className="py-4 space-y-4">
                <div className="space-y-2">
                    <Label>Due Date</Label>
                     <Popover>
                        <PopoverTrigger asChild>
                        <Button
                            variant={"outline"}
                            className={cn(
                            "w-full justify-start text-left font-normal",
                            !dueDate && "text-muted-foreground"
                            )}
                        >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {dueDate ? format(dueDate, "PPP") : <span>Pick a date</span>}
                        </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                            <Calendar
                                mode="single"
                                selected={dueDate}
                                onSelect={setDueDate}
                                initialFocus
                            />
                        </PopoverContent>
                    </Popover>
                </div>
              <div className="space-y-2">
                <Label htmlFor="checkout-notes">Notes</Label>
                <Textarea id="checkout-notes" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Add any relevant notes for this checkout..."/>
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
              <Button onClick={handleCheckOut}>Confirm Check-Out</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardFooter>
    </Card>
  )
}

function CreateKitDialog({ availableItems, onCreateKit }: { availableItems: Item[], onCreateKit: (kit: Omit<Kit, 'id' | 'status'>) => void }) {
    const [isOpen, setIsOpen] = useState(false);
    const [kitName, setKitName] = useState('');
    const [kitPurpose, setKitPurpose] = useState('');
    const [selectedItems, setSelectedItems] = useState<Record<string, Item>>({});
    const [searchTerm, setSearchTerm] = useState('');

    const filteredItems = availableItems.filter(item => {
        const name = 'variety' in item ? `${item.species} ${item.variety}` : item.name;
        const code = 'internalCode' in item ? item.internalCode : item.serial;
        return name.toLowerCase().includes(searchTerm.toLowerCase()) || code.toLowerCase().includes(searchTerm.toLowerCase());
    });

    const handleSelectItem = (item: Item, isSelected: boolean) => {
        setSelectedItems(prev => {
            const newSelected = {...prev};
            if (isSelected) {
                newSelected[item.id] = item;
            } else {
                delete newSelected[item.id];
            }
            return newSelected;
        });
    }

    const handleCreate = () => {
        if (kitName && kitPurpose && Object.keys(selectedItems).length > 0) {
            onCreateKit({
                name: kitName,
                purpose: kitPurpose,
                itemIds: Object.keys(selectedItems),
            });
            setIsOpen(false);
            setKitName('');
            setKitPurpose('');
            setSelectedItems({});
            setSearchTerm('');
        }
    }

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <Button>
                    <PlusCircle className="mr-2"/>
                    Create Kit
                </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
                <DialogHeader>
                    <DialogTitle>Create New Kit</DialogTitle>
                </DialogHeader>
                <div className="grid grid-cols-2 gap-8 py-4">
                    <div className="space-y-4">
                        <div>
                            <Label htmlFor="kit-name">Kit Name</Label>
                            <Input id="kit-name" value={kitName} onChange={(e) => setKitName(e.target.value)} placeholder="e.g. Week 3 Optics Set"/>
                        </div>
                         <div>
                            <Label htmlFor="kit-purpose">Purpose</Label>
                            <Input id="kit-purpose" value={kitPurpose} onChange={(e) => setKitPurpose(e.target.value)} placeholder="e.g. For GEM201 practicals"/>
                        </div>
                        <div>
                            <h4 className="font-medium text-sm mb-2">Selected Items ({Object.keys(selectedItems).length})</h4>
                            <ScrollArea className="h-48 rounded-md border p-2">
                                {Object.values(selectedItems).map(item => (
                                    <div key={item.id} className="flex items-center justify-between text-sm mb-1">
                                        <span>{'variety' in item ? item.variety : item.name}</span>
                                        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => handleSelectItem(item, false)}>
                                            <X className="h-4 w-4"/>
                                        </Button>
                                    </div>
                                ))}
                            </ScrollArea>
                        </div>
                    </div>
                    <div>
                         <Label>Available Items</Label>
                         <div className="relative">
                            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="Search by name or code..." className="pl-8 mb-2" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
                        </div>
                        <ScrollArea className="h-72 rounded-md border">
                            <div className="p-2">
                            {filteredItems.map(item => (
                                <div key={item.id} className="flex items-center space-x-2 p-2">
                                    <Checkbox id={`item-${item.id}`} checked={!!selectedItems[item.id]} onCheckedChange={(checked) => handleSelectItem(item, !!checked)}/>
                                    <div className="grid gap-1.5 leading-none">
                                        <label htmlFor={`item-${item.id}`} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                            {'variety' in item ? `${item.species} (${item.variety})` : item.name}
                                        </label>
                                        <p className="text-sm text-muted-foreground">
                                             {'internalCode' in item ? item.internalCode : item.serial}
                                        </p>
                                    </div>
                                </div>
                            ))}
                            </div>
                        </ScrollArea>
                    </div>
                </div>
                <DialogFooter>
                    <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                    <Button onClick={handleCreate} disabled={!kitName || !kitPurpose || Object.keys(selectedItems).length === 0}>Create Kit</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

export default function KitsPage() {
  const [kits, setKits] = useState<Kit[]>(initialKits);
  const [gemItems, setGemItems] = useState<GemItem[]>(allGemItems);
  const [toolItems, setToolItems] = useState<ToolItem[]>(allToolItems);
  const [movements, setMovements] = useState<Movement[]>(allMovements);
  const { toast } = useToast();

  const allItems = [...gemItems, ...toolItems];

  const handleCreateKit = (kitData: Omit<Kit, 'id' | 'status'>) => {
    const newKit: Kit = {
        id: `K${Date.now()}`,
        status: 'Assembled',
        ...kitData
    };
    setKits(prev => [...prev, newKit]);
    toast({
        title: 'Kit Created',
        description: `"${newKit.name}" has been successfully created.`,
    });
  };

  const handleCheckOut = (kit: Kit, dueDate: Date | undefined, notes: string) => {
    const newMovements: Movement[] = kit.itemIds.map(itemId => {
        const item = allItems.find(i => i.id === itemId);
        return {
            id: `M${Date.now()}${Math.random()}`,
            itemId: itemId,
            itemType: 'species' in item! ? 'Gem' : 'Tool',
            action: 'CheckOut',
            byUser: 'inv_manager',
            role: 'Inventory Manager',
            purpose: `Kit Checkout: ${kit.name}`,
            timestamp: new Date().toISOString(),
            dueDate: dueDate?.toISOString(),
            notes
        };
    });
    setMovements(prev => [...prev, ...newMovements]);

    setGemItems(prev => prev.map(item => kit.itemIds.includes(item.id) ? {...item, status: 'CheckedOut'} : item));
    setToolItems(prev => prev.map(item => kit.itemIds.includes(item.id) ? {...item, status: 'InUse'} : item));
    setKits(prev => prev.map(k => k.id === kit.id ? {...k, status: 'CheckedOut'} : k));

    toast({
        title: 'Kit Checked Out',
        description: `"${kit.name}" has been checked out.`,
    });
  };
  
  const handleCheckIn = (kit: Kit, notes: string) => {
    const newMovements: Movement[] = kit.itemIds.map(itemId => {
        const item = allItems.find(i => i.id === itemId);
        return {
            id: `M${Date.now()}${Math.random()}`,
            itemId: itemId,
            itemType: 'species' in item! ? 'Gem' : 'Tool',
            action: 'CheckIn',
            byUser: 'inv_manager',
            role: 'Inventory Manager',
            purpose: `Kit Return: ${kit.name}`,
            timestamp: new Date().toISOString(),
            notes
        };
    });
    setMovements(prev => [...prev, ...newMovements]);

    setGemItems(prev => prev.map(item => kit.itemIds.includes(item.id) ? {...item, status: 'Available'} : item));
    setToolItems(prev => prev.map(item => kit.itemIds.includes(item.id) ? {...item, status: 'Available'} : item));
    setKits(prev => prev.map(k => k.id === kit.id ? {...k, status: 'Assembled'} : k));

     toast({
        title: 'Kit Checked In',
        description: `"${kit.name}" has been checked in and items are now available.`,
    });
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Kits</h1>
          <p className="text-muted-foreground">
            Create and manage kits for classes and other purposes.
          </p>
        </div>
        <CreateKitDialog availableItems={allItems} onCreateKit={handleCreateKit} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {kits.map(kit => {
          const itemsInKit = kit.itemIds.map(id => allItems.find(item => item.id === id)).filter(Boolean) as Item[];
          return <KitCard key={kit.id} kit={kit} items={itemsInKit} onCheckOut={handleCheckOut} onCheckIn={handleCheckIn} />;
        })}
         {kits.length === 0 && (
            <p className="text-muted-foreground col-span-full text-center">No kits created yet. Click "Create Kit" to get started.</p>
         )}
      </div>
    </div>
  );
}
