'use client';

import { useState, useMemo } from 'react';
import {
  movements as initialMovements,
  gemItems,
  toolItems,
  courseSessions,
  type Movement,
} from '@/lib/data';
import { users } from '@/lib/users-data';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon, Filter, X } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import { format, parseISO } from 'date-fns';
import { DateRange } from 'react-day-picker';

export default function MovementsPage() {
  const [movements] = useState<Movement[]>(initialMovements);
  const [filters, setFilters] = useState({
    itemId: '',
    userId: '',
    courseId: '',
    action: '',
    dateRange: undefined as DateRange | undefined,
  });

  const allItems = [...gemItems, ...toolItems];

  const filteredMovements = useMemo(() => {
    return movements
      .filter(m => {
        const itemMatch = !filters.itemId || m.itemId === filters.itemId;
        const userMatch = !filters.userId || m.byUser === filters.userId;
        const courseMatch = !filters.courseId || m.courseSessionId === filters.courseId;
        const actionMatch = !filters.action || m.action === filters.action;
        const dateMatch = !filters.dateRange || (
            (!filters.dateRange.from || parseISO(m.timestamp) >= filters.dateRange.from) &&
            (!filters.dateRange.to || parseISO(m.timestamp) <= filters.dateRange.to)
        );
        return itemMatch && userMatch && courseMatch && actionMatch && dateMatch;
      })
      .sort((a, b) => parseISO(b.timestamp).getTime() - parseISO(a.timestamp).getTime());
  }, [movements, filters]);

  const getItemName = (id: string, type: 'Gem' | 'Tool') => {
    const item = allItems.find(i => i.id === id);
    if (!item) return 'Unknown Item';
    return type === 'Gem' ? (item as any).variety : item.name;
  };
  
  const resetFilters = () => {
    setFilters({ itemId: '', userId: '', courseId: '', action: '', dateRange: undefined });
  };

  const isFiltered = Object.values(filters).some(v => v);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Movement History</h1>
        <p className="text-muted-foreground">
          Track all item movements throughout the system.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Filters</CardTitle>
           <CardDescription>Refine the list of movement logs.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Select value={filters.itemId} onValueChange={(v) => setFilters(f => ({...f, itemId: v}))}>
              <SelectTrigger><SelectValue placeholder="Filter by Item..." /></SelectTrigger>
              <SelectContent>
                {allItems.map(item => <SelectItem key={item.id} value={item.id}>{item.name}</SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={filters.userId} onValueChange={(v) => setFilters(f => ({...f, userId: v}))}>
              <SelectTrigger><SelectValue placeholder="Filter by User..." /></SelectTrigger>
              <SelectContent>
                {users.map(u => <SelectItem key={u.id} value={u.name.toLowerCase().replace(' ', '_')}>{u.name}</SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={filters.action} onValueChange={(v) => setFilters(f => ({...f, action: v}))}>
              <SelectTrigger><SelectValue placeholder="Filter by Action..." /></SelectTrigger>
              <SelectContent>
                {['CheckOut', 'CheckIn', 'Damage', 'Loss'].map(a => <SelectItem key={a} value={a}>{a}</SelectItem>)}
              </SelectContent>
            </Select>
             <Popover>
                <PopoverTrigger asChild>
                    <Button variant="outline" className="justify-start text-left font-normal">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {filters.dateRange?.from ? 
                            filters.dateRange.to ? `${format(filters.dateRange.from, "LLL dd, y")} - ${format(filters.dateRange.to, "LLL dd, y")}`
                            : format(filters.dateRange.from, "LLL dd, y")
                         : <span>Filter by date...</span>}
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                    <Calendar mode="range" selected={filters.dateRange} onSelect={(range) => setFilters(f => ({...f, dateRange: range}))} />
                </PopoverContent>
            </Popover>
            {isFiltered && (
                <Button variant="ghost" onClick={resetFilters} className="flex items-center gap-2 text-muted-foreground">
                    <X className="h-4 w-4" /> Reset Filters
                </Button>
            )}
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Movement Log</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Purpose</TableHead>
                  <TableHead>Timestamp</TableHead>
                  <TableHead>Notes</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredMovements.length > 0 ? (
                  filteredMovements.map(m => (
                    <TableRow key={m.id}>
                      <TableCell>{getItemName(m.itemId, m.itemType)}</TableCell>
                      <TableCell>{m.action}</TableCell>
                      <TableCell>{m.byUser} ({m.role})</TableCell>
                      <TableCell>{m.purpose}</TableCell>
                      <TableCell>{format(parseISO(m.timestamp), 'PPpp')}</TableCell>
                      <TableCell>{m.notes}</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} className="h-24 text-center">No movements found for the selected filters.</TableCell>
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
