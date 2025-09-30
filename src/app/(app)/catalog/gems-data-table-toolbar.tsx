'use client';

import { Cross2Icon } from '@radix-ui/react-icons';
import type { Table } from '@tanstack/react-table';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { DataTableViewOptions } from '@/components/tables/data-table-view-options';
import { DataTableFacetedFilter } from '@/components/tables/data-table-faceted-filter';
import { masterData } from '@/lib/master-data';
import { gemItems } from '@/lib/data';
import { Slider } from '@/components/ui/slider';
import { useState, useEffect } from 'react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Carat } from 'lucide-react';


interface DataTableToolbarProps<TData> {
  table: Table<TData>;
}

export function DataTableToolbar<TData>({
  table,
}: DataTableToolbarProps<TData>) {
  const isFiltered = table.getState().columnFilters.length > 0;
  const [caratRange, setCaratRange] = useState([0, 20]);

  useEffect(() => {
    const currentCaratFilter = table.getColumn('carat')?.getFilterValue() as [number, number] | undefined;
    if(currentCaratFilter) {
      setCaratRange(currentCaratFilter)
    } else {
      const allCarats = gemItems.map(g => g.carat);
      const minCarat = Math.min(...allCarats);
      const maxCarat = Math.max(...allCarats);
      setCaratRange([minCarat, maxCarat]);
    }
  }, [table.getColumn('carat')?.getFilterValue()])


  const handleCaratChange = (newRange: number[]) => {
      setCaratRange(newRange);
  }

  const applyCaratFilter = () => {
    table.getColumn('carat')?.setFilterValue((old: [number, number] | undefined) => {
        if (old && old[0] === caratRange[0] && old[1] === caratRange[1]) {
            return old;
        }
        return caratRange;
    });
  }

  const speciesOptions = masterData.species.map(s => ({label: s, value: s}));
  const colorOptions = masterData.colorGrades.map(c => ({label: c, value: c}));
  const treatmentOptions = ["None", ...masterData.treatments].map(t => ({label: t, value: t}));
  const statusOptions = ['Available', 'CheckedOut', 'Reserved', 'Damaged'].map(s => ({label: s, value: s}));


  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-1 items-center space-x-2">
        <Input
          placeholder="Filter by code..."
          value={
            (table.getColumn('internalCode')?.getFilterValue() as string) ?? ''
          }
          onChange={(event) =>
            table.getColumn('internalCode')?.setFilterValue(event.target.value)
          }
          className="h-10 w-[150px] lg:w-[250px]"
        />
        {table.getColumn('species') && (
          <DataTableFacetedFilter
            column={table.getColumn('species')}
            title="Species"
            options={speciesOptions}
          />
        )}
        {table.getColumn('color') && (
          <DataTableFacetedFilter
            column={table.getColumn('color')}
            title="Color"
            options={colorOptions}
          />
        )}
        {table.getColumn('treatments') && (
          <DataTableFacetedFilter
            column={table.getColumn('treatments')}
            title="Treatments"
            options={treatmentOptions}
          />
        )}
        {table.getColumn('status') && (
          <DataTableFacetedFilter
            column={table.getColumn('status')}
            title="Status"
            options={statusOptions}
          />
        )}
         <Popover>
            <PopoverTrigger asChild>
                <Button variant="outline" className="h-10 gap-2">
                    <Carat/>
                    Carat
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80">
                <div className="grid gap-4">
                    <div className="space-y-2">
                        <h4 className="font-medium leading-none">Carat Range</h4>
                        <p className="text-sm text-muted-foreground">
                            Filter gems by their carat weight.
                        </p>
                    </div>
                    <div className="grid gap-2">
                         <div className="flex items-center justify-between">
                            <span>{caratRange[0]} ct</span>
                            <span>{caratRange[1]} ct</span>
                        </div>
                        <Slider
                            defaultValue={caratRange}
                            min={0}
                            max={20}
                            step={0.1}
                            onValueChange={handleCaratChange}
                        />
                    </div>
                    <Button onClick={applyCaratFilter}>Apply</Button>
                </div>
            </PopoverContent>
        </Popover>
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
      <DataTableViewOptions table={table} />
    </div>
  );
}
