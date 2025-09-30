'use client';

import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Checkbox } from '@/components/ui/checkbox';
import { gemItems, toolItems, kits } from '@/lib/data';
import type { GemItem, ToolItem, Kit } from '@/lib/data';
import { QrCode } from 'lucide-react';
import { cn } from '@/lib/utils';

type Item = (GemItem & { type: 'Gem' }) | (ToolItem & { type: 'Tool' }) | (Kit & { type: 'Kit' });

const itemData = {
  gems: gemItems.map(item => ({ ...item, type: 'Gem', code: item.internalCode })) as Item[],
  tools: toolItems.map(item => ({ ...item, type: 'Tool', code: item.serial })) as Item[],
  kits: kits.map(item => ({ ...item, type: 'Kit', code: item.id })) as Item[],
};

type EntityType = keyof typeof itemData;

export default function LabelsPage() {
  const [selectedEntityType, setSelectedEntityType] = useState<EntityType>('gems');
  const [selectedItems, setSelectedItems] = useState<Record<string, Item>>({});
  const [labelSize, setLabelSize] = useState<'small' | 'medium'>('medium');

  const handleSelect = (item: Item, isSelected: boolean) => {
    setSelectedItems(prev => {
      const newSelected = { ...prev };
      if (isSelected) {
        newSelected[item.id] = item;
      } else {
        delete newSelected[item.id];
      }
      return newSelected;
    });
  };

  const selectedItemsArray = Object.values(selectedItems);

  const ItemTable = ({ items }: { items: Item[] }) => (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[50px]">
              <Checkbox
                checked={items.length > 0 && items.every(item => selectedItems[item.id])}
                onCheckedChange={(checked) => {
                  const newSelected = { ...selectedItems };
                  if (checked) {
                    items.forEach(item => newSelected[item.id] = item);
                  } else {
                    items.forEach(item => delete newSelected[item.id]);
                  }
                  setSelectedItems(newSelected);
                }}
              />
            </TableHead>
            <TableHead>{items[0]?.type === 'Gem' ? 'Code' : 'ID/Serial'}</TableHead>
            <TableHead>Name</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map(item => (
            <TableRow key={item.id}>
              <TableCell>
                <Checkbox
                  checked={!!selectedItems[item.id]}
                  onCheckedChange={(checked) => handleSelect(item, !!checked)}
                />
              </TableCell>
              <TableCell>{(item as any).code || item.id}</TableCell>
              <TableCell>{item.name}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );

  const LabelPreview = ({ item, size }: { item: Item, size: 'small' | 'medium' }) => {
    const sizeClasses = size === 'small' ? 'w-[100px] h-[100px] p-2' : 'w-[150px] h-[150px] p-3';
    const qrSize = size === 'small' ? 'w-16 h-16' : 'w-24 h-24';
    const textSize = size === 'small' ? 'text-xs' : 'text-sm';
    
    const code = (item as any).internalCode || (item as any).serial || item.id;

    return (
      <div className={cn("border rounded-lg flex flex-col items-center justify-center text-center bg-white text-black", sizeClasses)}>
        <QrCode className={cn("mx-auto", qrSize)} />
        <p className={cn("font-mono font-semibold mt-1", textSize)}>{code}</p>
      </div>
    );
  };
  
  const PrintSheetPreview = () => (
    <div className="bg-gray-300 p-4 rounded-lg">
      <div className="bg-white p-4 shadow-lg w-[210mm] min-h-[297mm]">
          <div className="grid grid-cols-4 gap-4">
              {selectedItemsArray.map(item => (
                  <LabelPreview key={`print-${item.id}`} item={item} size={labelSize} />
              ))}
          </div>
      </div>
    </div>
  );


  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Labels &amp; IDs</h1>
        <p className="text-muted-foreground">
          Generate and print labels for items.
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
            <Card className="rounded-2xl shadow-sm">
                <CardHeader>
                    <CardTitle>Select Items</CardTitle>
                    <CardDescription>Choose which items you want to generate labels for.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Tabs value={selectedEntityType} onValueChange={(value) => setSelectedEntityType(value as EntityType)}>
                        <TabsList className="grid w-full grid-cols-3">
                            <TabsTrigger value="gems">Gems</TabsTrigger>
                            <TabsTrigger value="tools">Tools</TabsTrigger>
                            <TabsTrigger value="kits">Kits</TabsTrigger>
                        </TabsList>
                        <TabsContent value="gems" className="mt-4">
                            <ItemTable items={itemData.gems} />
                        </TabsContent>
                        <TabsContent value="tools" className="mt-4">
                             <ItemTable items={itemData.tools} />
                        </TabsContent>
                        <TabsContent value="kits" className="mt-4">
                            <ItemTable items={itemData.kits} />
                        </TabsContent>
                    </Tabs>
                </CardContent>
            </Card>
        </div>
        <div className="space-y-8">
            <Card className="rounded-2xl shadow-sm">
                <CardHeader>
                    <CardTitle>Configuration</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <Label className="font-medium">Label Size</Label>
                        <RadioGroup defaultValue={labelSize} onValueChange={(value) => setLabelSize(value as 'small' | 'medium')} className="mt-2">
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="small" id="small" />
                                <Label htmlFor="small">Small (25x25mm)</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="medium" id="medium" />
                                <Label htmlFor="medium">Medium (35x35mm)</Label>
                            </div>
                        </RadioGroup>
                    </div>

                    <Dialog>
                        <DialogTrigger asChild>
                            <Button className="w-full" disabled={selectedItemsArray.length === 0}>Print Sheet</Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl">
                            <DialogHeader>
                                <DialogTitle>Print Preview</DialogTitle>
                            </DialogHeader>
                            <div className="max-h-[80vh] overflow-auto p-4">
                                <PrintSheetPreview />
                            </div>
                        </DialogContent>
                    </Dialog>
                </CardContent>
            </Card>
            <Card className="rounded-2xl shadow-sm">
                <CardHeader>
                    <CardTitle>Label Preview</CardTitle>
                </CardHeader>
                <CardContent>
                    {selectedItemsArray.length > 0 ? (
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                            {selectedItemsArray.slice(0, 6).map(item => (
                                <LabelPreview key={item.id} item={item} size={labelSize} />
                            ))}
                        </div>
                    ) : (
                        <p className="text-muted-foreground text-center">No items selected.</p>
                    )}
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
