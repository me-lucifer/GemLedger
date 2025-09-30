'use client';

import { useMemo } from 'react';
import { gemItems, toolItems, movements, courseSessions } from '@/lib/data';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Download } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { isPast, format } from 'date-fns';

export default function ReportsPage() {
  const { toast } = useToast();

  const inventoryBySpecies = useMemo(() => {
    const counts: Record<string, number> = {};
    gemItems.forEach(gem => {
      counts[gem.species] = (counts[gem.species] || 0) + 1;
    });
    return Object.entries(counts);
  }, []);

  const inventoryByStatus = useMemo(() => {
    const counts: Record<string, number> = {};
    [...gemItems, ...toolItems].forEach(item => {
      counts[item.status] = (counts[item.status] || 0) + 1;
    });
    return Object.entries(counts);
  }, []);

  const overdueItems = useMemo(() => {
    return movements
      .filter(m => m.action === 'CheckOut' && m.dueDate && isPast(new Date(m.dueDate)))
      .map(m => {
        const item = [...gemItems, ...toolItems].find(i => i.id === m.itemId);
        return { ...m, itemName: item?.name };
      })
      .sort((a,b) => new Date(a.dueDate!).getTime() - new Date(b.dueDate!).getTime());
  }, []);
  
  const calibrationDue = useMemo(() => {
    return toolItems
        .filter(t => t.calibrationDue && isPast(new Date(t.calibrationDue)))
        .sort((a,b) => new Date(a.calibrationDue!).getTime() - new Date(b.calibrationDue!).getTime());
  }, []);
  
  const usageByCourse = useMemo(() => {
    const usage: Record<string, {name: string, count: number}> = {};
    movements.forEach(m => {
        if (m.courseSessionId) {
            if (!usage[m.courseSessionId]) {
                const session = courseSessions.find(cs => cs.id === m.courseSessionId);
                usage[m.courseSessionId] = { name: session ? `${session.courseName} - ${session.sessionCode}` : 'Unknown Session', count: 0 };
            }
            usage[m.courseSessionId].count += 1;
        }
    });
    return Object.entries(usage);
  }, []);


  const handleExport = (reportName: string) => {
    toast({
      title: 'Exporting Report',
      description: `The "${reportName}" report is being generated.`,
    });
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Reports</h1>
        <p className="text-muted-foreground">
          View and export key data from the system.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Inventory Snapshot */}
        <Card className="rounded-2xl shadow-sm">
          <CardHeader>
            <CardTitle>Inventory Snapshot</CardTitle>
            <CardDescription>Current count of items by species and status.</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
             <div>
                <h4 className="font-semibold mb-2">By Species</h4>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Species</TableHead>
                            <TableHead className="text-right">Count</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {inventoryBySpecies.map(([species, count]) => (
                            <TableRow key={species}>
                                <TableCell>{species}</TableCell>
                                <TableCell className="text-right">{count}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
             </div>
             <div>
                <h4 className="font-semibold mb-2">By Status</h4>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Count</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {inventoryByStatus.map(([status, count]) => (
                            <TableRow key={status}>
                                <TableCell><Badge variant="secondary">{status}</Badge></TableCell>
                                <TableCell className="text-right">{count}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
             </div>
          </CardContent>
          <CardFooter>
            <Button variant="outline" onClick={() => handleExport('Inventory Snapshot')}>
                <Download className="mr-2 h-4 w-4"/>
                Export CSV
            </Button>
          </CardFooter>
        </Card>

        {/* Overdue Items */}
        <Card className="rounded-2xl shadow-sm">
          <CardHeader>
            <CardTitle>Overdue Items</CardTitle>
            <CardDescription>Items that have passed their due date.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Item</TableHead>
                        <TableHead>User</TableHead>
                        <TableHead>Due Date</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {overdueItems.length > 0 ? overdueItems.map(item => (
                        <TableRow key={item.id}>
                            <TableCell>{item.itemName}</TableCell>
                            <TableCell>{item.byUser}</TableCell>
                            <TableCell><Badge variant="destructive">{format(new Date(item.dueDate!), 'PPP')}</Badge></TableCell>
                        </TableRow>
                    )) : (
                        <TableRow><TableCell colSpan={3} className="text-center h-24">No overdue items.</TableCell></TableRow>
                    )}
                </TableBody>
            </Table>
          </CardContent>
           <CardFooter>
            <Button variant="outline" onClick={() => handleExport('Overdue Items')}>
                <Download className="mr-2 h-4 w-4"/>
                Export CSV
            </Button>
          </CardFooter>
        </Card>
        
        {/* Calibration Due */}
        <Card className="rounded-2xl shadow-sm">
          <CardHeader>
            <CardTitle>Tool Calibration Due</CardTitle>
            <CardDescription>Tools requiring calibration.</CardDescription>
          </CardHeader>
          <CardContent>
             <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Tool</TableHead>
                        <TableHead>Serial</TableHead>
                        <TableHead>Due Date</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {calibrationDue.length > 0 ? calibrationDue.map(tool => (
                        <TableRow key={tool.id}>
                            <TableCell>{tool.name}</TableCell>
                            <TableCell>{tool.serial}</TableCell>
                            <TableCell><Badge variant="destructive">{format(new Date(tool.calibrationDue!), 'PPP')}</Badge></TableCell>
                        </TableRow>
                    )) : (
                        <TableRow><TableCell colSpan={3} className="text-center h-24">No tools require calibration.</TableCell></TableRow>
                    )}
                </TableBody>
            </Table>
          </CardContent>
          <CardFooter>
            <Button variant="outline" onClick={() => handleExport('Calibration Due')}>
                <Download className="mr-2 h-4 w-4"/>
                Export CSV
            </Button>
          </CardFooter>
        </Card>

        {/* Usage by Course */}
        <Card className="rounded-2xl shadow-sm">
          <CardHeader>
            <CardTitle>Usage by Course</CardTitle>
            <CardDescription>Item movements associated with course sessions.</CardDescription>
          </CardHeader>
          <CardContent>
             <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Course Session</TableHead>
                        <TableHead className="text-right"># of Items Used</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {usageByCourse.length > 0 ? usageByCourse.map(([sessionId, data]) => (
                        <TableRow key={sessionId}>
                            <TableCell>{data.name}</TableCell>
                            <TableCell className="text-right">{data.count}</TableCell>
                        </TableRow>
                    )) : (
                         <TableRow><TableCell colSpan={2} className="text-center h-24">No course usage data.</TableCell></TableRow>
                    )}
                </TableBody>
            </Table>
          </CardContent>
          <CardFooter>
            <Button variant="outline" onClick={() => handleExport('Usage by Course')}>
                <Download className="mr-2 h-4 w-4"/>
                Export CSV
            </Button>
          </CardFooter>
        </Card>

      </div>
    </div>
  );
}