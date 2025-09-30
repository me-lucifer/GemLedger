'use client';

import type { GemItem, Location } from '@/lib/data';
import type { ColumnDef } from '@tanstack/react-table';
import { DataTableColumnHeader } from '@/components/tables/data-table-column-header';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Checkbox } from '@/components/ui/checkbox';

const gemImageMap: Record<string, string> = {
    'Sapphire': 'gem-sapphire',
    'Emerald': 'gem-emerald',
    'Amethyst': 'gem-amethyst',
    'Ruby': 'gem-ruby',
    'Diamond': 'gem-diamond',
    'Opal': 'gem-opal',
}

const getPlaceholderImage = (variety: string) => {
    const gemImageId = gemImageMap[variety] || 'gem-generic';
    return PlaceHolderImages.find(img => img.id === gemImageId);
};


export const columns = ({ locations }: { locations: Location[] }): ColumnDef<GemItem>[] => [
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
        const gem = row.original;
        const placeholderImage = getPlaceholderImage(gem.variety);
        return (
            <div className="w-12 h-12 flex items-center justify-center">
                {placeholderImage ? (
                    <Image
                        src={placeholderImage.imageUrl}
                        alt={gem.variety}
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
    accessorKey: 'internalCode',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Code" />
    ),
  },
  {
    accessorKey: 'species',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Species" />
    ),
    cell: ({ row }) => {
        const gem = row.original;
        return `${gem.species} (${gem.variety})`
    },
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id))
    },
  },
  {
    accessorKey: 'color',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Color" />
    ),
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id))
    },
  },
  {
    accessorKey: 'carat',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Carat" />
    ),
    cell: ({ row }) => `${row.getValue('carat')} ct`
  },
  {
    accessorKey: 'cut',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Cut" />
    ),
    enableHiding: true,
  },
    {
    accessorKey: 'clarity',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Clarity" />
    ),
    enableHiding: true,
  },
  {
    accessorKey: 'treatments',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Treatments" />
    ),
    cell: ({ row }) => {
        const treatments: string[] = row.getValue("treatments");
        if (treatments.length === 0) return <Badge variant="outline">None</Badge>
        return <div className="flex flex-col gap-1">{treatments.map(t => <Badge key={t} variant="secondary">{t}</Badge>)}</div>
    },
    filterFn: (row, id, value) => {
      const rowValues: string[] = row.getValue(id);
      if (value.includes("None") && rowValues.length === 0) {
        return true;
      }
      return value.some((v: string) => rowValues.includes(v));
    }
  },
  {
    accessorKey: 'RI',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="RI" />
    ),
    enableHiding: true,
  },
  {
    accessorKey: 'SG',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="SG" />
    ),
    enableHiding: true,
  },
    {
    accessorKey: 'fluorescence',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Fluorescence" />
    ),
    enableHiding: true,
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
        if (status === 'Damaged') variant = 'destructive';
        return <Badge variant={variant}>{status}</Badge>
    },
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id))
    },
  },
  {
    accessorKey: 'tags',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Tags" />
    ),
    cell: ({ row }) => {
        const tags: string[] = row.getValue("tags");
        return <div className="flex flex-wrap gap-1 w-32">{tags.map(t => <Badge key={t} variant="outline" className="text-xs">{t}</Badge>)}</div>
    },
    enableHiding: true,
  },
];
