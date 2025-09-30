'use server';

/**
 * @fileOverview Transforms a data table into different formats using natural language.
 *
 * - transformDataTableFormat - A function that transforms the data table.
 * - TransformDataTableFormatInput - The input type for the transformDataTableFormat function.
 * - TransformDataTableFormatOutput - The return type for the transformDataTableFormat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TransformDataTableFormatInputSchema = z.object({
  tableData: z.string().describe('The data table in CSV format.'),
  transformationPrompt: z
    .string()
    .describe(
      'A natural language prompt describing the desired transformation of the data table.'
    ),
});
export type TransformDataTableFormatInput = z.infer<
  typeof TransformDataTableFormatInputSchema
>;

const TransformDataTableFormatOutputSchema = z.object({
  transformedTableData: z
    .string()
    .describe('The transformed data table in CSV format.'),
});

export type TransformDataTableFormatOutput = z.infer<
  typeof TransformDataTableFormatOutputSchema
>;

export async function transformDataTableFormat(
  input: TransformDataTableFormatInput
): Promise<TransformDataTableFormatOutput> {
  return transformDataTableFormatFlow(input);
}

const transformDataTableFormatPrompt = ai.definePrompt({
  name: 'transformDataTableFormatPrompt',
  input: {schema: TransformDataTableFormatInputSchema},
  output: {schema: TransformDataTableFormatOutputSchema},
  prompt: `You are an expert data transformation specialist. You will receive a data table in CSV format, along with a natural language prompt describing how to transform the table.

Your goal is to transform the data table according to the prompt and return the transformed data table in CSV format.

Data Table (CSV):
{{{tableData}}}

Transformation Prompt:
{{{transformationPrompt}}}

Transformed Data Table (CSV):`,
});

const transformDataTableFormatFlow = ai.defineFlow(
  {
    name: 'transformDataTableFormatFlow',
    inputSchema: TransformDataTableFormatInputSchema,
    outputSchema: TransformDataTableFormatOutputSchema,
  },
  async input => {
    const {output} = await transformDataTableFormatPrompt(input);
    return output!;
  }
);
