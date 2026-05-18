'use server';
/**
 * @fileOverview An AI tool to generate rich, mouth-watering descriptions for M Chou products.
 *
 * - generateDecadentDescription - A function that handles the description generation process.
 * - GenerateDecadentDescriptionInput - The input type for the generateDecadentDescription function.
 * - GenerateDecadentDescriptionOutput - The return type for the generateDecadentDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDecadentDescriptionInputSchema = z.object({
  productName: z.string().describe('The name of the dessert product.'),
  productType: z
    .string()
    .describe('The type of dessert (e.g., "choux pastry", "crepe", "waffle").'),
  keyIngredients: z
    .string()
    .describe('A comma-separated list of key ingredients (e.g., "local lavender, organic honey, fresh cream").'),
  flavorProfile: z
    .string()
    .describe('Adjectives describing the flavor profile (e.g., "sweet, floral, delicate").'),
});
export type GenerateDecadentDescriptionInput = z.infer<typeof GenerateDecadentDescriptionInputSchema>;

const GenerateDecadentDescriptionOutputSchema = z.object({
  description: z
    .string()
    .describe('A rich, mouth-watering description for the dessert, maintaining a luxurious tone.'),
});
export type GenerateDecadentDescriptionOutput = z.infer<typeof GenerateDecadentDescriptionOutputSchema>;

export async function generateDecadentDescription(
  input: GenerateDecadentDescriptionInput
): Promise<GenerateDecadentDescriptionOutput> {
  return generateDecadentDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateDecadentDescriptionPrompt',
  input: {schema: GenerateDecadentDescriptionInputSchema},
  output: {schema: GenerateDecadentDescriptionOutputSchema},
  prompt: `You are a master patisserie marketing copywriter for M Chou, a luxury dessert brand specializing in choux pastries, crepes, and waffles. Your goal is to create enticing, mouth-watering descriptions that evoke indulgence and sophistication.\n\nWrite a decadent and luxurious description for the following M Chou dessert:\n\nProduct Name: "{{{productName}}}"\nProduct Type: "{{{productType}}}"\nKey Ingredients: {{{keyIngredients}}}\nFlavor Profile: {{{flavorProfile}}}\n\nThe description should be 1-3 sentences long and maintain the high-end, elegant tone of M Chou. Focus on sensory details and highlight the premium nature of the ingredients and craftsmanship.`,
});

const generateDecadentDescriptionFlow = ai.defineFlow(
  {
    name: 'generateDecadentDescriptionFlow',
    inputSchema: GenerateDecadentDescriptionInputSchema,
    outputSchema: GenerateDecadentDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
