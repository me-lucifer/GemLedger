import { sampleGemstones, type Gemstone } from '@/lib/sample-data';
import { TablesClient } from './client';

async function getData(): Promise<Gemstone[]> {
  // Fetch data from your API here.
  // For now, we'll use the sample data.
  return sampleGemstones;
}

export default async function TablesPage() {
  const data = await getData();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Interactive Tables</h1>
        <p className="text-muted-foreground">
          Sort, search, and transform your datasets with AI.
        </p>
      </div>
      <TablesClient data={data} />
    </div>
  );
}
