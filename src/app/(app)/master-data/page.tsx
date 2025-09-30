'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { X, Plus } from 'lucide-react';
import { masterData as initialMasterData } from '@/lib/master-data';

type MasterDataKey = keyof typeof initialMasterData;

export default function MasterDataPage() {
  const [data, setData] = useState(initialMasterData);
  const [newValues, setNewValues] = useState<Record<MasterDataKey, string>>({
    species: '',
    treatments: '',
    cutTypes: '',
    colorGrades: '',
    clarityScales: '',
    tags: '',
  });

  const handleAddItem = (category: MasterDataKey) => {
    const value = newValues[category].trim();
    if (value && !data[category].includes(value)) {
      setData(prevData => ({
        ...prevData,
        [category]: [...prevData[category], value],
      }));
      setNewValues(prev => ({ ...prev, [category]: '' }));
    }
  };

  const handleRemoveItem = (category: MasterDataKey, item: string) => {
    setData(prevData => ({
      ...prevData,
      [category]: prevData[category].filter(i => i !== item),
    }));
  };

  const handleInputChange = (category: MasterDataKey, value: string) => {
    setNewValues(prev => ({ ...prev, [category]: value }));
  };
  
  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, category: MasterDataKey) => {
    if (e.key === 'Enter') {
      handleAddItem(category);
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Master Data</h1>
        <p className="text-muted-foreground">
          Manage controlled vocabularies for gem and tool properties.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Object.keys(data).map(key => {
          const category = key as MasterDataKey;
          const title = category.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
          
          return (
            <Card key={category} className="rounded-2xl shadow-sm">
              <CardHeader>
                <CardTitle>{title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {data[category].map(item => (
                    <Badge key={item} variant="secondary" className="group text-sm">
                      {item}
                      <button onClick={() => handleRemoveItem(category, item)} className="ml-2 rounded-full opacity-50 group-hover:opacity-100 hover:bg-destructive/20 transition-opacity">
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
                <div className="mt-4 flex gap-2">
                  <Input 
                    placeholder={`Add new ${title.slice(0,-1).toLowerCase()}...`} 
                    value={newValues[category]}
                    onChange={(e) => handleInputChange(category, e.target.value)}
                    onKeyDown={(e) => handleInputKeyDown(e, category)}
                  />
                  <Button size="icon" onClick={() => handleAddItem(category)} disabled={!newValues[category].trim()}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
