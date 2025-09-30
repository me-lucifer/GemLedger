'use client';

import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { GemsTable } from './gems-table';
import { ToolsTable } from './tools-table';
import { ItemDetailsDrawer } from './item-details-drawer';
import { gemItems, toolItems, locations, movements, requests, courseSessions, type Request } from '@/lib/data';
import type { GemItem, ToolItem } from '@/lib/data';
import { Gem, Wrench } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

type Item = GemItem | ToolItem;

export default function CatalogPage() {
  const [selectedItem, setSelectedItem] = useState<Item | null>(null);
  const [currentRequests, setRequests] = useState<Request[]>(requests);
  const { toast } = useToast();

  const handleRowClick = (item: Item) => {
    setSelectedItem(item);
  };

  const handleDrawerClose = () => {
    setSelectedItem(null);
  };

  const handleCreateRequest = (newRequest: Omit<Request, 'id' | 'requesterUser' | 'role'>) => {
    const request: Request = {
      id: `R${Date.now()}`,
      requesterUser: 'student_user', // This would be the logged in user
      role: 'Student',
      ...newRequest
    };
    setRequests(prev => [...prev, request]);
    toast({
      title: 'Request Submitted',
      description: 'Your request has been submitted for approval.',
    });
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Catalog</h1>
        <p className="text-muted-foreground">
          Browse and manage your inventory of gems and tools.
        </p>
      </div>

      <Tabs defaultValue="gems">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="gems">
            <Gem className="mr-2 h-4 w-4" />
            Gems
          </TabsTrigger>
          <TabsTrigger value="tools">
            <Wrench className="mr-2 h-4 w-4" />
            Tools
          </TabsTrigger>
        </TabsList>
        <TabsContent value="gems">
          <GemsTable onRowClick={handleRowClick} data={gemItems} locations={locations} />
        </TabsContent>
        <TabsContent value="tools">
          <ToolsTable onRowClick={handleRowClick} data={toolItems} locations={locations} />
        </TabsContent>
      </Tabs>

      <ItemDetailsDrawer
        item={selectedItem}
        isOpen={!!selectedItem}
        onClose={handleDrawerClose}
        locations={locations}
        movements={movements}
        courseSessions={courseSessions}
        onCreateRequest={handleCreateRequest}
      />
    </div>
  );
}
