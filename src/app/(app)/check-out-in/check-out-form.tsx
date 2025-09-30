'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { CalendarIcon } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { Textarea } from '@/components/ui/textarea';
import type { GemItem, ToolItem, CourseSession } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Checkbox } from '@/components/ui/checkbox';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import type { CheckoutItem } from './page';

interface CheckOutFormProps {
    gemItems: GemItem[];
    toolItems: ToolItem[];
    courseSessions: CourseSession[];
    onCheckOut: (
        selectedItems: Record<string, CheckoutItem>,
        purpose: string,
        courseSessionId: string | undefined,
        dueDate: Date | undefined,
        notes: string
    ) => void;
}

export function CheckOutForm({ gemItems, toolItems, courseSessions, onCheckOut }: CheckOutFormProps) {
    const [purpose, setPurpose] = useState('');
    const [courseSessionId, setCourseSessionId] = useState<string | undefined>();
    const [dueDate, setDueDate] = useState<Date>();
    const [notes, setNotes] = useState('');
    const [selectedItems, setSelectedItems] = useState<Record<string, CheckoutItem>>({});
    
    const allItems = [
        ...gemItems.map(i => ({...i, itemType: 'Gem' as const})),
        ...toolItems.map(i => ({...i, itemType: 'Tool' as const})),
    ];

    const handleSelect = (item: CheckoutItem, isSelected: boolean) => {
        setSelectedItems(prev => {
            const newSelected = {...prev};
            if (isSelected) {
                newSelected[item.id] = item;
            } else {
                delete newSelected[item.id];
            }
            return newSelected;
        });
    };

    const handleSubmit = () => {
        if (purpose && Object.keys(selectedItems).length > 0) {
            onCheckOut(selectedItems, purpose, courseSessionId, dueDate, notes);
            // Reset form
            setPurpose('');
            setCourseSessionId(undefined);
            setDueDate(undefined);
            setNotes('');
            setSelectedItems({});
        }
    };
    
    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Check-Out Details</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="purpose">Purpose</Label>
                            <Select onValueChange={setPurpose} value={purpose}>
                                <SelectTrigger id="purpose">
                                    <SelectValue placeholder="Select a purpose" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Class">Class</SelectItem>
                                    <SelectItem value="Research">Research</SelectItem>
                                    <SelectItem value="Loan">Loan</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        {purpose === 'Class' && (
                        <div className="space-y-2">
                            <Label htmlFor="course">Course Session</Label>
                             <Select onValueChange={setCourseSessionId} value={courseSessionId}>
                                <SelectTrigger id="course">
                                    <SelectValue placeholder="Select a course" />
                                </SelectTrigger>
                                <SelectContent>
                                    {courseSessions.map(cs => (
                                        <SelectItem key={cs.id} value={cs.id}>{cs.courseName} - {cs.sessionCode}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        )}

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
                            <Label htmlFor="notes">Notes</Label>
                            <Textarea id="notes" placeholder="Add any relevant notes..." value={notes} onChange={e => setNotes(e.target.value)} />
                        </div>
                        
                        <Button onClick={handleSubmit} className="w-full" disabled={!purpose || Object.keys(selectedItems).length === 0}>
                            Check-Out {Object.keys(selectedItems).length} Items
                        </Button>
                    </CardContent>
                </Card>
            </div>
            <div className="lg:col-span-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Select Items</CardTitle>
                        <CardDescription>Choose items to check out.</CardDescription>
                    </CardHeader>
                    <CardContent>
                       <div className="rounded-md border max-h-[600px] overflow-y-auto">
                            <Table>
                                <TableHeader>
                                <TableRow>
                                    <TableHead className="w-[50px]"></TableHead>
                                    <TableHead>Code/Serial</TableHead>
                                    <TableHead>Name/Variety</TableHead>
                                    <TableHead>Type</TableHead>
                                </TableRow>
                                </TableHeader>
                                <TableBody>
                                {allItems.map(item => (
                                    <TableRow key={item.id}>
                                    <TableCell>
                                        <Checkbox
                                        checked={!!selectedItems[item.id]}
                                        onCheckedChange={(checked) => handleSelect(item, !!checked)}
                                        />
                                    </TableCell>
                                    <TableCell>{'internalCode' in item ? item.internalCode : item.serial}</TableCell>
                                    <TableCell>{item.itemType === 'Gem' ? item.variety : item.name}</TableCell>
                                    <TableCell>{item.itemType}</TableCell>
                                    </TableRow>
                                ))}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
