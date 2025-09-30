'use client';

import { useState } from 'react';
import { gemItems, toolItems } from '@/lib/data';
import type { GemItem, ToolItem } from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Camera, Search, QrCode } from 'lucide-react';
import { ItemDetailsDrawer } from '../catalog/item-details-drawer';
import { locations, movements, courseSessions, requests, type Request } from '@/lib/data';

type Item = GemItem | ToolItem;

export default function ScanPage() {
  const [scanInput, setScanInput] = useState('');
  const [foundItem, setFoundItem] = useState<Item | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [currentRequests, setRequests] = useState<Request[]>(requests);

  const allItems = [...gemItems, ...toolItems];

  const handleSearch = () => {
    setError(null);
    setFoundItem(null);
    if (!scanInput.trim()) {
      setError('Please enter an item code or serial number.');
      return;
    }
    const item = allItems.find(
      (i) =>
        ('internalCode' in i && i.internalCode === scanInput) ||
        ('serial' in i && i.serial === scanInput)
    );

    if (item) {
      setFoundItem(item);
      setIsDrawerOpen(true);
    } else {
      setError(`No item found with code "${scanInput}".`);
    }
  };

  const handleDrawerClose = () => {
      setIsDrawerOpen(false);
      setFoundItem(null);
  }

  const handleCreateRequest = (newRequest: Omit<Request, 'id' | 'requesterUser' | 'role'>) => {
    // This is a placeholder function for the demo
    const request: Request = {
      id: `R${Date.now()}`,
      requesterUser: 'student_user', // This would be the logged in user
      role: 'Student',
      ...newRequest
    };
    setRequests(prev => [...prev, request]);
    console.log('New Request Created:', request);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Scan Item</h1>
        <p className="text-muted-foreground">
          Simulate scanning an item's QR code or entering its code manually.
        </p>
      </div>

      <Card className="max-w-xl mx-auto">
        <CardHeader>
          <CardTitle>Find Item by Code</CardTitle>
          <CardDescription>
            Enter the item's internal code (for gems) or serial number (for tools).
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <div className="relative flex-grow">
                <QrCode className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                    placeholder="e.g., CS01-A or R-67890"
                    className="pl-10"
                    value={scanInput}
                    onChange={(e) => setScanInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                />
            </div>
            <Button onClick={handleSearch}>
                <Search className="mr-2 h-4 w-4" /> Search
            </Button>
          </div>
          
          <Button variant="outline" className="w-full" disabled>
            <Camera className="mr-2 h-4 w-4" /> Open Camera (Demo)
          </Button>

          {error && <Alert variant="destructive"><AlertTitle>Error</AlertTitle><AlertDescription>{error}</AlertDescription></Alert>}

           <Alert>
            <AlertTitle>Note</AlertTitle>
            <AlertDescription>
                Live camera scanning will use in-browser camera APIs in a future version.
            </AlertDescription>
           </Alert>
        </CardContent>
      </Card>
      
      <ItemDetailsDrawer
        item={foundItem}
        isOpen={isDrawerOpen}
        onClose={handleDrawerClose}
        locations={locations}
        movements={movements}
        courseSessions={courseSessions}
        onCreateRequest={handleCreateRequest}
      />
    </div>
  );
}
