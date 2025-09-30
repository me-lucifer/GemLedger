'use client'

import { useState, useMemo } from "react";
import type { Table } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { BarChart, PieChart as PieChartIcon } from "lucide-react";
import {
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart as RechartsBarChart,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Label } from "../ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface VisualizeToolProps<TData> {
  table: Table<TData>;
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

export function VisualizeTool<TData>({ table }: VisualizeToolProps<TData>) {
    const [selectedColumn, setSelectedColumn] = useState<string>('hardness');

    const data = useMemo(() => {
        return table.getCoreRowModel().rows.map(row => row.original);
    }, [table]);

    const numericColumns = useMemo(() => {
        const firstRow = data[0];
        if (!firstRow) return [];
        return Object.keys(firstRow).filter(key => typeof (firstRow as any)[key] === 'number');
    }, [data]);

    const categoricalColumns = useMemo(() => {
        const firstRow = data[0];
        if (!firstRow) return [];
        return Object.keys(firstRow).filter(key => typeof (firstRow as any)[key] === 'string' && key !== 'id');
    }, [data]);

    const pieChartData = useMemo(() => {
        const counts: {[key: string]: number} = {};
        data.forEach(row => {
            const value = (row as any)[selectedColumn];
            if(value) {
                counts[value] = (counts[value] || 0) + 1;
            }
        });
        return Object.entries(counts).map(([name, value]) => ({ name, value }));
    }, [data, selectedColumn])


  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">
          <BarChart className="mr-2 h-4 w-4" />
          Visualize
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-3xl">
        <SheetHeader>
          <SheetTitle>Visualize Data</SheetTitle>
          <SheetDescription>
            Plot graphs based on the data in the table.
          </SheetDescription>
        </SheetHeader>
        <div className="py-4">
             <Tabs defaultValue="bar">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="bar"><BarChart className="mr-2 h-4 w-4" />Bar Chart</TabsTrigger>
                    <TabsTrigger value="pie"><PieChartIcon className="mr-2 h-4 w-4" />Pie Chart</TabsTrigger>
                </TabsList>
                <TabsContent value="bar">
                    <Card className="mt-4 rounded-2xl">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle>Distribution</CardTitle>
                                <div className="flex items-center gap-2">
                                    <Label htmlFor="numeric-column">Column</Label>
                                    <Select value={selectedColumn} onValueChange={setSelectedColumn}>
                                        <SelectTrigger id="numeric-column" className="w-[180px]">
                                            <SelectValue placeholder="Select column" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {numericColumns.map(col => <SelectItem key={col} value={col}>{col}</SelectItem>)}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <ResponsiveContainer width="100%" height={400}>
                                <RechartsBarChart data={data}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                                    <Tooltip
                                        contentStyle={{
                                            background: "hsl(var(--background))",
                                            borderColor: "hsl(var(--border))",
                                        }}
                                    />
                                    <Legend />
                                    <Bar dataKey={selectedColumn} fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                                </RechartsBarChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="pie">
                     <Card className="mt-4 rounded-2xl">
                        <CardHeader>
                             <div className="flex items-center justify-between">
                                <CardTitle>Composition</CardTitle>
                                <div className="flex items-center gap-2">
                                    <Label htmlFor="categorical-column">Column</Label>
                                    <Select value={selectedColumn} onValueChange={setSelectedColumn}>
                                        <SelectTrigger id="categorical-column" className="w-[180px]">
                                            <SelectValue placeholder="Select column" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {categoricalColumns.map(col => <SelectItem key={col} value={col}>{col}</SelectItem>)}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                           <ResponsiveContainer width="100%" height={400}>
                                <PieChart>
                                    <Pie data={pieChartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={150} label>
                                         {pieChartData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                         contentStyle={{
                                            background: "hsl(var(--background))",
                                            borderColor: "hsl(var(--border))",
                                        }}
                                    />
                                    <Legend />
                                </PieChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
      </SheetContent>
    </Sheet>
  );
}
