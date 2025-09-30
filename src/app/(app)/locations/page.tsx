'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { gemItems, toolItems, locations, type Location } from '@/lib/data';
import { FileTree, Folder, Building, Box, ChevronDown, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

interface LocationNode extends Location {
  children: LocationNode[];
  itemCount: number;
}

const iconMap = {
  Building: <Building className="h-4 w-4" />,
  Room: <Folder className="h-4 w-4" />,
  Cabinet: <Box className="h-4 w-4" />,
  Drawer: <Folder className="h-4 w-4" />,
  Tray: <FileTree className="h-4 w-4" />,
  Slot: <FileTree className="h-4 w-4" />,
};

function buildLocationTree(locations: Location[]): LocationNode[] {
  const locationMap: Record<string, LocationNode> = {};
  const rootLocations: LocationNode[] = [];

  const allItems = [...gemItems, ...toolItems];
  const itemCounts: Record<string, number> = {};
  allItems.forEach(item => {
    itemCounts[item.currentLocationId] = (itemCounts[item.currentLocationId] || 0) + 1;
  });

  locations.forEach(location => {
    locationMap[location.id] = { ...location, children: [], itemCount: itemCounts[location.id] || 0 };
  });

  Object.values(locationMap).forEach(node => {
    if (node.parentId && locationMap[node.parentId]) {
      locationMap[node.parentId].children.push(node);
      locationMap[node.parentId].itemCount += node.itemCount; // Propagate count to parent
    } else {
      rootLocations.push(node);
    }
  });

  return rootLocations;
}

function LocationNodeComponent({ node, level }: { node: LocationNode; level: number }) {
  const [isOpen, setIsOpen] = useState(level < 2);

  return (
    <div>
      <div 
        className={cn("flex items-center space-x-2 py-1 px-2 rounded-md hover:bg-muted/50", `pl-${level * 4}`)}
        style={{ paddingLeft: `${level * 1.5}rem` }}
      >
        {node.children.length > 0 ? (
          <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
          </Button>
        ) : (
          <span className="w-6" />
        )}
        <div className="flex items-center gap-2">
            {iconMap[node.type] || <Folder className="h-4 w-4" />}
            <span className="font-medium">{node.name}</span>
            <span className="text-sm text-muted-foreground">({node.code})</span>
        </div>
        <div className="flex-grow" />
        {node.itemCount > 0 && (
          <Badge variant="secondary">{node.itemCount} item{node.itemCount > 1 ? 's' : ''}</Badge>
        )}
      </div>
      {isOpen && node.children.map(child => (
        <LocationNodeComponent key={child.id} node={child} level={level + 1} />
      ))}
    </div>
  );
}

export default function LocationsPage() {
  const { toast } = useToast();
  const locationTree = useMemo(() => buildLocationTree(locations), []);

  const handleGenerateCodes = () => {
    toast({
      title: 'Codes Generated',
      description: 'Location codes have been simulated successfully.',
    });
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Locations</h1>
        <p className="text-muted-foreground">
          Manage the hierarchical structure of your storage locations.
        </p>
      </div>
      <Card className="rounded-2xl shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Location Hierarchy</CardTitle>
            <CardDescription>View and manage all locations.</CardDescription>
          </div>
          <div className="flex gap-2">
             <Button variant="outline" disabled>Add Location</Button>
            <Button onClick={handleGenerateCodes}>Generate Codes</Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {locationTree.map(node => (
              <LocationNodeComponent key={node.id} node={node} level={0} />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
