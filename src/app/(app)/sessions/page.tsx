'use client';

import { useState } from 'react';
import {
  courseSessions as initialCourseSessions,
  kits as allKits,
  type CourseSession,
  type Kit,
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
import { useToast } from '@/hooks/use-toast';
import { PlusCircle, Calendar as CalendarIcon, Link2 } from 'lucide-react';
import { format } from 'date-fns';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

function CreateSessionDialog({ onCreate }: { onCreate: (session: Omit<CourseSession, 'id'>) => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const [courseName, setCourseName] = useState('');
  const [sessionCode, setSessionCode] = useState('');
  const [date, setDate] = useState<Date | undefined>();
  const [notes, setNotes] = useState('');

  const handleCreate = () => {
    if (courseName && sessionCode && date) {
      onCreate({
        courseName,
        sessionCode,
        date: date.toISOString(),
        trainerUser: 'current_user', // Placeholder
        notes,
      });
      setIsOpen(false);
      setCourseName('');
      setSessionCode('');
      setDate(undefined);
      setNotes('');
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button>
          <PlusCircle className="mr-2" />
          Create Session
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create New Course Session</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="course-name">Course Name/Code</Label>
            <Input id="course-name" value={courseName} onChange={e => setCourseName(e.target.value)} placeholder="e.g., GEM-101" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="session-code">Session Code</Label>
            <Input id="session-code" value={sessionCode} onChange={e => setSessionCode(e.target.value)} placeholder="e.g., FALL23-S1" />
          </div>
          <div className="space-y-2">
            <Label>Date</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className={cn("w-full justify-start text-left font-normal", !date && "text-muted-foreground")}>
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, "PPP") : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
              </PopoverContent>
            </Popover>
          </div>
          <div className="space-y-2">
            <Label htmlFor="session-notes">Notes</Label>
            <Textarea id="session-notes" value={notes} onChange={e => setNotes(e.target.value)} placeholder="Any specific details about this session..." />
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
          <Button onClick={handleCreate} disabled={!courseName || !sessionCode || !date}>Create Session</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function LinkKitDialog({ session, onLinkKit }: { session: CourseSession, onLinkKit: (sessionId: string, kitId: string) => void }) {
    const [isOpen, setIsOpen] = useState(false);
    const [kitId, setKitId] = useState<string>('');

    const handleLink = () => {
        if(kitId) {
            onLinkKit(session.id, kitId);
            setIsOpen(false);
        }
    }
    
    return (
         <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" size="sm"><Link2 className="mr-2 h-4 w-4" />Link Kit</Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Link Kit to {session.courseName}</DialogTitle>
                </DialogHeader>
                <div className="py-4 space-y-2">
                    <Label htmlFor="kit-select">Select Kit</Label>
                    <Select onValueChange={setKitId}>
                        <SelectTrigger id="kit-select">
                            <SelectValue placeholder="Choose a kit..." />
                        </SelectTrigger>
                        <SelectContent>
                            {allKits.filter(k => !k.courseSessionId).map(kit => (
                                <SelectItem key={kit.id} value={kit.id}>{kit.name}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                <DialogFooter>
                    <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                    <Button onClick={handleLink} disabled={!kitId}>Link Kit</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

export default function SessionsPage() {
  const [sessions, setSessions] = useState<CourseSession[]>(initialCourseSessions);
  const [kits, setKits] = useState<Kit[]>(allKits);
  const { toast } = useToast();

  const handleCreateSession = (sessionData: Omit<CourseSession, 'id'>) => {
    const newSession: CourseSession = {
      id: `CS${Date.now()}`,
      ...sessionData,
    };
    setSessions(prev => [...prev, newSession]);
    toast({
      title: 'Session Created',
      description: `"${newSession.courseName} - ${newSession.sessionCode}" has been added.`,
    });
  };

  const handleLinkKit = (sessionId: string, kitId: string) => {
    setKits(prev => prev.map(k => k.id === kitId ? {...k, courseSessionId: sessionId} : k));
    toast({
        title: 'Kit Linked',
        description: `Kit has been successfully linked to the session.`
    })
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Sessions</h1>
          <p className="text-muted-foreground">
            Manage course sessions and linked equipment kits.
          </p>
        </div>
        <CreateSessionDialog onCreate={handleCreateSession} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {sessions.map(session => {
            const linkedKits = kits.filter(k => k.courseSessionId === session.id);
            return (
                <Card key={session.id}>
                    <CardHeader>
                        <CardTitle>{session.courseName}</CardTitle>
                        <CardDescription>{session.sessionCode} - {format(new Date(session.date), 'PPP')}</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <h4 className="font-medium text-sm mb-2">Linked Kits</h4>
                        <div className="space-y-2">
                            {linkedKits.length > 0 ? linkedKits.map(kit => (
                                <div key={kit.id} className="text-sm p-2 bg-muted/50 rounded-md">
                                    {kit.name}
                                </div>
                            )) : (
                                <p className="text-sm text-muted-foreground">No kits linked.</p>
                            )}
                        </div>
                         {session.notes && (
                            <div className="mt-4">
                                <h4 className="font-medium text-sm mb-1">Notes</h4>
                                <p className="text-sm text-muted-foreground italic">"{session.notes}"</p>
                            </div>
                         )}
                    </CardContent>
                    <CardFooter>
                       <LinkKitDialog session={session} onLinkKit={handleLinkKit} />
                    </CardFooter>
                </Card>
            )
        })}
        {sessions.length === 0 && (
            <p className="text-muted-foreground col-span-full text-center">No sessions created yet.</p>
        )}
      </div>
    </div>
  );
}
