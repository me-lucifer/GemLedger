'use client';

import { Cross2Icon } from '@radix-ui/react-icons';
import type { Table } from '@tanstack/react-table';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { DataTableViewOptions } from './data-table-view-options';
import { TransformTool } from './transform-tool';
import { VisualizeTool } from './visualize-tool';

interface DataTableToolbarProps<TData> {
  table: Table<TData>;
  onDataChange: (data: TData[]) => void;
  initialData: TData[];
}

export function DataTableToolbar<TData>({
  table,
  onDataChange,
  initialData
}: DataTableToolbarProps<TData>) {
  const isFiltered = table.getState().columnFilters.length > 0;

  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-1 items-center space-x-2">
        <Input
          placeholder="Filter by name..."
          value={(table.getColumn('name')?.getFilterValue() as string) ?? ''}
          onChange={(event) =>
            table.getColumn('name')?.setFilterValue(event.target.value)
          }
          className="h-10 w-[150px] lg:w-[250px]"
        />
        {isFiltered && (
          <Button
            variant="ghost"
            onClick={() => table.resetColumnFilters()}
            className="h-10 px-2 lg:px-3"
          >
            Reset
            <Cross2Icon className="ml-2 h-4 w-4" />
          </Button>
        )}
      </div>
      <div className="flex items-center space-x-2">
        <Button variant="outline" onClick={() => onDataChange(initialData)}>Reset Data</Button>
        <VisualizeTool table={table} />
        <TransformTool table={table} onDataChange={onDataChange} />
        <DataTableViewOptions table={table} />
      </div>
    </div>
  );
}
