'use client';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import type { GemItem, ToolItem, Location, Movement, CourseSession, Request } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Upload, FileText, History, MapPin, Tag, Hand, CalendarIcon } from 'lucide-react';
import { useAuth } from '@/contexts/auth-context';
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

type Item = GemItem | ToolItem;

interface ItemDetailsDrawerProps {
  item: Item | null;
  isOpen: boolean;
  onClose: () => void;
  locations: Location[];
  movements: Movement[];
  courseSessions: CourseSession[];
  onCreateRequest: (request: Omit<Request, 'id' | 'requesterUser' | 'role'>) => void;
}

const gemImageMap: Record<string, string> = {
    'Sapphire': 'gem-sapphire',
    'Emerald': 'gem-emerald',
    'Amethyst': 'gem-amethyst',
    'Ruby': 'gem-ruby',
    'Diamond': 'gem-diamond',
    'Opal': 'gem-opal',
}

const DetailRow = ({ label, value }: { label: string; value: React.ReactNode }) => (
  <div className="grid grid-cols-2 gap-4">
    <p className="text-sm text-muted-foreground">{label}</p>
    <p className="text-sm font-medium text-right">{value}</p>
  </div>
);

function RequestItemDialog({ item, courseSessions, onCreateRequest, onDialogChange }: { item: Item, courseSessions: CourseSession[], onCreateRequest: (request: Omit<Request, 'id' | 'requesterUser' | 'role'>) => void, onDialogChange: (open: boolean) => void }) {
    const [neededOn, setNeededOn] = useState<Date | undefined>();
    const [courseSessionId, setCourseSessionId] = useState<string | undefined>();
    const [notes, setNotes] = useState('');
    
    const handleSubmit = () => {
        if (neededOn && item) {
            onCreateRequest({
                itemId: item.id,
                neededOn: neededOn.toISOString(),
                notes,
                status: 'Pending',
            });
            onDialogChange(false); // Close dialog on submit
        }
    };
    
    return (
        <DialogContent>
            <DialogHeader>
                <DialogTitle>Request Item</DialogTitle>
                <DialogDescription>Submit a request to use this item for a course session.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
                <div className="space-y-2">
                    <Label>Needed On</Label>
                    <Popover>
                        <PopoverTrigger asChild>
                        <Button
                            variant={"outline"}
                            className={cn(
                            "w-full justify-start text-left font-normal",
                            !neededOn && "text-muted-foreground"
                            )}
                        >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {neededOn ? format(neededOn, "PPP") : <span>Pick a date</span>}
                        </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                            <Calendar
                                mode="single"
                                selected={neededOn}
                                onSelect={setNeededOn}
                                initialFocus
                            />
                        </PopoverContent>
                    </Popover>
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="course-session">Course Session (Optional)</Label>
                    <Select onValueChange={setCourseSessionId}>
                        <SelectTrigger id="course-session">
                            <SelectValue placeholder="Select a session" />
                        </SelectTrigger>
                        <SelectContent>
                            {courseSessions.map(session => (
                                <SelectItem key={session.id} value={session.id}>{session.courseName} - {session.sessionCode}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="request-notes">Notes</Label>
                    <Textarea id="request-notes" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="e.g., For specific gravity measurement exercise." />
                </div>
            </div>
            <DialogFooter>
                <DialogClose asChild>
                    <Button variant="outline">Cancel</Button>
                </DialogClose>
                <Button onClick={handleSubmit} disabled={!neededOn}>Submit Request</Button>
            </DialogFooter>
        </DialogContent>
    )
}

export function ItemDetailsDrawer({ item, isOpen, onClose, locations, movements, courseSessions, onCreateRequest }: ItemDetailsDrawerProps) {
  const { role } = useAuth();
  const [isRequestDialogOpen, setIsRequestDialogOpen] = useState(false);
  
  if (!item) return null;

  const isGem = 'species' in item;
  const location = locations.find(l => l.id === item.currentLocationId);
  const itemMovements = movements.filter(m => m.itemId === item.id).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  
  const getPlaceholderImage = () => {
    if (isGem) {
      const gemImageId = gemImageMap[item.variety] || 'gem-generic';
      return PlaceHolderImages.find(img => img.id === gemImageId);
    }
    return PlaceHolderImages.find(img => img.id === 'gem-generic');
  };

  const placeholderImage = getPlaceholderImage();

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-2xl flex flex-col">
        <SheetHeader>
          <SheetTitle>{isGem ? `${item.species} (${item.variety})` : item.name}</SheetTitle>
          <SheetDescription>
            {isGem ? item.internalCode : `S/N: ${item.serial}`}
          </SheetDescription>
        </SheetHeader>
        <div className="space-y-6 py-6 overflow-y-auto flex-grow">

          {/* Photo Gallery */}
          <div className="space-y-3">
             <h4 className="font-semibold">Photo Gallery</h4>
             <div className="grid grid-cols-3 gap-4">
                {[1,2,3].map(i => (
                    placeholderImage ? (
                        <Image
                            key={i}
                            src={`${placeholderImage.imageUrl}&${i}`}
                            alt={placeholderImage.description}
                            width={150}
                            height={150}
                            className="rounded-lg object-cover aspect-square"
                            data-ai-hint={placeholderImage.imageHint}
                        />
                    ) : <div className="bg-muted rounded-lg aspect-square" />
                ))}
             </div>
          </div>

          <Separator />
          
          {/* Details */}
          <div className="space-y-3">
             <h4 className="font-semibold">Details</h4>
             <div className="space-y-2">
                {isGem ? (
                  <>
                    <DetailRow label="Color" value={item.color} />
                    <DetailRow label="Carat" value={`${item.carat} ct`} />
                    <DetailRow label="Cut" value={item.cut} />
                    <DetailRow label="Clarity" value={item.clarity} />
                    <DetailRow label="Origin" value={item.origin} />
                    <DetailRow label="Dimensions" value={item.dimensions} />
                    <DetailRow label="RI" value={item.RI} />
                    <DetailRow label="SG" value={item.SG} />
                    <DetailRow label="Fluorescence" value={item.fluorescence} />
                    <DetailRow label="Optic Class" value={item.opticClass} />
                    <DetailRow label="Treatments" value={item.treatments.length > 0 ? item.treatments.join(', ') : 'None'} />
                  </>
                ) : (
                  <>
                    <DetailRow label="Type" value={item.type} />
                    <DetailRow label="Condition" value={item.condition} />
                    <DetailRow label="Status" value={item.status} />
                    {item.calibrationDue && <DetailRow label="Calibration Due" value={new Date(item.calibrationDue).toLocaleDateString()} />}
                  </>
                )}
             </div>
          </div>

          <Separator />

          {/* Location and Status */}
           <div className="space-y-3">
             <h4 className="font-semibold flex items-center gap-2"><MapPin className="h-4 w-4" />Location & Status</h4>
             <div className="space-y-2">
                <DetailRow label="Current Location" value={location?.name || 'N/A'} />
                <DetailRow label="Location Code" value={location?.code || 'N/A'} />
                <DetailRow label="Status" value={<Badge variant={item.status === 'Available' ? 'default' : 'secondary'}>{item.status}</Badge>} />
             </div>
          </div>

          {isGem && item.tags.length > 0 && (
            <>
            <Separator />
            <div className="space-y-3">
                <h4 className="font-semibold flex items-center gap-2"><Tag className="h-4 w-4" />Tags</h4>
                <div className="flex flex-wrap gap-2">
                    {item.tags.map(tag => (
                        <Badge key={tag} variant="outline">{tag}</Badge>
                    ))}
                </div>
            </div>
            </>
          )}

          <Separator />
          
          {/* Certificates */}
          <div className="space-y-3">
             <h4 className="font-semibold flex items-center gap-2"><FileText className="h-4 w-4" />Certificates</h4>
             <div className="space-y-2">
                {isGem && item.certificates.length > 0 ? (
                    item.certificates.map(cert => (
                        <div key={cert} className="flex items-center justify-between rounded-md border p-3">
                            <p className="font-medium">{cert}</p>
                            <Button variant="outline" size="sm">View</Button>
                        </div>
                    ))
                ) : (
                    <p className="text-sm text-muted-foreground">No certificates on file.</p>
                )}
                {role !== 'Student' && (
                    <Button variant="outline" className="w-full">
                        <Upload className="mr-2 h-4 w-4" />
                        Upload Certificate
                    </Button>
                )}
             </div>
          </div>
          
          <Separator />

          {/* Movement History */}
          <div className="space-y-3">
             <h4 className="font-semibold flex items-center gap-2"><History className="h-4 w-4" />Movement History</h4>
             <div className="space-y-4">
                {itemMovements.length > 0 ? (
                    itemMovements.map(move => (
                        <div key={move.id} className="flex items-start gap-4">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
                                <History className="h-4 w-4 text-muted-foreground"/>
                            </div>
                            <div className="grid gap-1">
                               <p className="font-medium">{move.action} by {move.byUser} ({move.role})</p>
                               <p className="text-sm text-muted-foreground">{new Date(move.timestamp).toLocaleString()}</p>
                               {move.notes && <p className="text-sm text-muted-foreground italic">"{move.notes}"</p>}
                            </div>
                        </div>
                    ))
                ) : (
                     <p className="text-sm text-muted-foreground">No movement history recorded.</p>
                )}
             </div>
          </div>

        </div>
        <SheetFooter className="mt-auto pt-6">
          <Button onClick={onClose} variant="outline" className="w-full sm:w-auto">
            Close
          </Button>
           {role === 'Student' && item.status === 'Available' && (
               <Dialog open={isRequestDialogOpen} onOpenChange={setIsRequestDialogOpen}>
                <DialogTrigger asChild>
                    <Button className="w-full sm:w-auto">
                        <Hand className="mr-2 h-4 w-4" />
                        Request Item
                    </Button>
                </DialogTrigger>
                <RequestItemDialog item={item} courseSessions={courseSessions} onCreateRequest={onCreateRequest} onDialogChange={setIsRequestDialogOpen} />
               </Dialog>
          )}
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
