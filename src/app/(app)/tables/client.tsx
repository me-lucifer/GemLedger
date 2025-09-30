'use client';

import { useState } from 'react';
import { columns } from '@/components/tables/columns';
import { DataTable } from '@/components/tables/data-table';
import type { Gemstone } from '@/lib/sample-data';

interface TablesClientProps {
  data: Gemstone[];
}

export function TablesClient({ data: initialData }: TablesClientProps) {
  const [data, setData] = useState<Gemstone[]>(initialData);

  return (
    <DataTable
      columns={columns}
      data={data}
      onDataChange={setData}
      initialData={initialData}
    />
  );
}
