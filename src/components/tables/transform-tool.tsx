"use client";

import { useState, useTransition } from "react";
import type { Table } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Wand2, Loader2 } from "lucide-react";
import { transformDataTableFormat } from "@/ai/flows/transform-data-table-format";
import { csvToGemstones, gemstonesToCsv } from "@/lib/sample-data";

interface TransformToolProps<TData> {
  table: Table<TData>;
  onDataChange: (data: TData[]) => void;
}

export function TransformTool<TData>({
  table,
  onDataChange,
}: TransformToolProps<TData>) {
  const [isOpen, setIsOpen] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleTransform = () => {
    startTransition(async () => {
      try {
        const currentData = table.getCoreRowModel().rows.map((row) => row.original) as any[];
        const csvData = gemstonesToCsv(currentData);

        const result = await transformDataTableFormat({
          tableData: csvData,
          transformationPrompt: prompt,
        });

        if (result.transformedTableData) {
          const newGemstones = csvToGemstones(result.transformedTableData) as TData[];
          onDataChange(newGemstones);
          toast({
            title: "Transformation Successful",
            description: "The data table has been updated.",
          });
          setIsOpen(false);
          setPrompt("");
        } else {
            throw new Error("Transformation returned no data.");
        }
      } catch (error) {
        console.error("Transformation failed:", error);
        toast({
          variant: "destructive",
          title: "Transformation Failed",
          description: "Could not transform the data. Please try a different prompt.",
        });
      }
    });
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="outline">
          <Wand2 className="mr-2 h-4 w-4" />
          Transform
        </Button>
      </SheetTrigger>
      <SheetContent className="sm:max-w-lg">
        <SheetHeader>
          <SheetTitle>Transform Data with AI</SheetTitle>
          <SheetDescription>
            Describe how you want to change the table. For example, "remove all
            colorless gems" or "increase the price of all gems from Brazil by
            10%".
          </SheetDescription>
        </SheetHeader>
        <div className="grid gap-4 py-4">
          <div className="grid w-full items-center gap-1.5">
            <Label htmlFor="prompt">Transformation Prompt</Label>
            <Textarea
              id="prompt"
              placeholder="e.g., show only gems with hardness greater than 8"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="min-h-[120px]"
            />
          </div>
        </div>
        <SheetFooter>
          <Button
            onClick={handleTransform}
            disabled={isPending || !prompt}
          >
            {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Apply Transformation
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
