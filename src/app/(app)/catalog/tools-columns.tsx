'use client';

import type { ToolItem, Location } from '@/lib/data';
import type { ColumnDef } from '@tanstack/react-table';
import { DataTableColumnHeader } from '@/components/tables/data-table-column-header';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Checkbox } from '@/components/ui/checkbox';


export const toolsColumns = ({ locations }: { locations: Location[] }): ColumnDef<ToolItem>[] => [
  {
    id: 'select',
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && 'indeterminate')
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
        onClick={(e) => e.stopPropagation()}
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    id: 'photo',
    header: 'Photo',
    cell: ({ row }) => {
        const tool = row.original;
        const placeholderImage = PlaceHolderImages.find(img => img.id === 'gem-generic'); // Replace with tool-specific images if available
        return (
            <div className="w-12 h-12 flex items-center justify-center">
                {placeholderImage ? (
                    <Image
                        src={placeholderImage.imageUrl}
                        alt={tool.name}
                        width={40}
                        height={40}
                        className="rounded-md object-cover"
                        data-ai-hint={placeholderImage.imageHint}
                    />
                ) : (
                    <div className="w-10 h-10 bg-muted rounded-md" />
                )}
            </div>
        )
    },
    enableSorting: false,
  },
  {
    accessorKey: 'name',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Name" />
    ),
  },
  {
    accessorKey: 'type',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Type" />
    ),
  },
  {
    accessorKey: 'serial',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Serial" />
    ),
  },
  {
    accessorKey: 'condition',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Condition" />
    ),
  },
  {
    accessorKey: 'calibrationDue',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Calibration Due" />
    ),
    cell: ({ row }) => {
        const date = row.getValue('calibrationDue') as string;
        return date ? new Date(date).toLocaleDateString() : 'N/A';
    }
  },
  {
    accessorKey: 'currentLocationId',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Location" />
    ),
    cell: ({ row }) => {
        const locationId = row.getValue('currentLocationId');
        const location = locations.find(l => l.id === locationId);
        return location ? location.name : 'N/A'
    }
  },
  {
    accessorKey: 'status',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Status" />
    ),
    cell: ({ row }) => {
        const status = row.getValue('status') as string;
        let variant: "default" | "secondary" | "destructive" | "outline" = 'secondary';
        if (status === 'Available') variant = 'default';
        if (status === 'UnderMaintenance') variant = 'destructive';
        return <Badge variant={variant}>{status}</Badge>
    },
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id))
    },
  },
];
