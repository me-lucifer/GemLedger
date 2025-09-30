'use client';

import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { gemItems as allGemItems, toolItems as allToolItems, movements as allMovements, type GemItem, type ToolItem, type Movement, courseSessions, kits } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { CheckOutForm } from './check-out-form';
import { CheckInList } from './check-in-list';

export type CheckoutItem = (GemItem & { itemType: 'Gem' }) | (ToolItem & { itemType: 'Tool' });

export default function CheckOutInPage() {
  const [gemItems, setGemItems] = useState<GemItem[]>(allGemItems);
  const [toolItems, setToolItems] = useState<ToolItem[]>(allToolItems);
  const [movements, setMovements] = useState<Movement[]>(allMovements);
  
  const { toast } = useToast();

  const handleCheckOut = (
    selectedItems: Record<string, CheckoutItem>,
    purpose: string,
    courseSessionId: string | undefined,
    dueDate: Date | undefined,
    notes: string
  ) => {
    const newMovements: Movement[] = Object.values(selectedItems).map((item): Movement => ({
      id: `M${Date.now()}${Math.random()}`,
      itemId: item.id,
      itemType: item.itemType,
      action: 'CheckOut',
      byUser: 'inv_manager',
      role: 'Inventory Manager',
      purpose,
      courseSessionId,
      dueDate: dueDate?.toISOString(),
      timestamp: new Date().toISOString(),
      notes,
    }));
    
    setMovements(prev => [...prev, ...newMovements]);

    const updatedGemItems = gemItems.map(gem => {
        if (selectedItems[gem.id] && selectedItems[gem.id].itemType === 'Gem') {
            return {...gem, status: 'CheckedOut'};
        }
        return gem;
    });
    setGemItems(updatedGemItems);
    
    const updatedToolItems = toolItems.map(tool => {
        if (selectedItems[tool.id] && selectedItems[tool.id].itemType === 'Tool') {
            return {...tool, status: 'InUse'};
        }
        return tool;
    });
    setToolItems(updatedToolItems);

    toast({
      title: 'Items Checked Out',
      description: `${Object.keys(selectedItems).length} items have been successfully checked out.`,
    });
  };

  const handleCheckIn = (item: CheckoutItem, conditionNotes: string, isDamaged: boolean, isLost: boolean) => {
    let action: 'CheckIn' | 'Damage' | 'Loss' = 'CheckIn';
    let newStatus: GemItem['status'] | ToolItem['status'] = 'Available';

    if (isDamaged) {
      action = 'Damage';
      newStatus = 'Damaged';
    }
    if (isLost) {
      action = 'Loss';
      // Potentially a new status 'Lost' could be added to the model
    }

    const newMovement: Movement = {
        id: `M${Date.now()}${Math.random()}`,
        itemId: item.id,
        itemType: item.itemType,
        action: action,
        byUser: 'inv_manager',
        role: 'Inventory Manager',
        purpose: 'Item Return',
        timestamp: new Date().toISOString(),
        notes: conditionNotes,
    };
    setMovements(prev => [...prev, newMovement]);

     if (item.itemType === 'Gem') {
      setGemItems(gems => gems.map(g => g.id === item.id ? { ...g, status: newStatus as GemItem['status'] } : g));
    } else {
      setToolItems(tools => tools.map(t => t.id === item.id ? { ...t, status: newStatus as ToolItem['status'] } : t));
    }
    
    toast({
        title: `Item ${action === 'CheckIn' ? 'Checked In' : 'Status Updated'}`,
        description: `${item.name} has been processed.`,
    });
  };

  const checkedOutItems = [
    ...gemItems.filter(item => item.status === 'CheckedOut').map(i => ({ ...i, itemType: 'Gem' as const })),
    ...toolItems.filter(item => item.status === 'InUse').map(i => ({ ...i, itemType: 'Tool' as const })),
  ].map(item => {
    const movement = movements
      .filter(m => m.itemId === item.id && m.action === 'CheckOut')
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())[0];
    return { ...item, movement };
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Check-Out / Check-In</h1>
        <p className="text-muted-foreground">
          Manage the circulation of inventory items.
        </p>
      </div>

      <Tabs defaultValue="checkout">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="checkout">Check-Out</TabsTrigger>
          <TabsTrigger value="checkin">Check-In</TabsTrigger>
        </TabsList>
        <TabsContent value="checkout">
            <CheckOutForm 
                gemItems={gemItems.filter(g => g.status === 'Available')}
                toolItems={toolItems.filter(t => t.status === 'Available')}
                courseSessions={courseSessions}
                onCheckOut={handleCheckOut}
            />
        </TabsContent>
        <TabsContent value="checkin">
          <Card>
            <CardHeader>
              <CardTitle>Items Currently Checked Out</CardTitle>
            </CardHeader>
            <CardContent>
              <CheckInList items={checkedOutItems} onCheckIn={handleCheckIn} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
