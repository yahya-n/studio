'use server';

/**
 * @fileOverview A flow to generate dish images based on a given style.
 *
 * - generateDishImage - A function that generates a dish image.
 * - GenerateDishImageInput - The input type for the generateDishImage function.
 * - GenerateDishImageOutput - The return type for the generateDishImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDishImageInputSchema = z.object({
  dishName: z.string().describe('The name of the dish to generate an image for.'),
});
export type GenerateDishImageInput = z.infer<typeof GenerateDishImageInputSchema>;

const GenerateDishImageOutputSchema = z.object({
  imageUrl: z.string().describe('The URL of the generated dish image as a data URI.'),
});
export type GenerateDishImageOutput = z.infer<typeof GenerateDishImageOutputSchema>;

export async function generateDishImage(input: GenerateDishImageInput): Promise<GenerateDishImageOutput> {
  return generateDishImageFlow(input);
}

const generateDishImagePrompt = ai.definePrompt({
  name: 'generateDishImagePrompt',
  input: {schema: GenerateDishImageInputSchema},
  output: {schema: GenerateDishImageOutputSchema},
  prompt: `Create a square, premium food photography image of {{{dishName}}}\n\nStyle & Composition:\n\nBackground: A bold monochrome Deep Slate Grey background with a smooth gradient. Clean and minimal.\n\nSubject: The dish is plated centrally on a high-end artisan ceramic plate. The lighting is crisp studio lighting (rembrandt style) with soft shadows to highlight textures.\n\nArrangement: Surround the bottom of the plate with raw ingredients artfully arranged (e.g., fresh herbs, whole peppercorns, garlic cloves, or truffles), similar to a deconstructed view.\n\nAesthetic: Modern, vibrant, high contrast, and appetizing. The food should look glossy and hot.\n\nConstraint: No distracting patterns or clutter. Keep it simple, bold, and color-blocked.\n\nMood: Sophisticated, culinary, Michelin-star quality.`,
});

const generateDishImageFlow = ai.defineFlow(
  {
    name: 'generateDishImageFlow',
    inputSchema: GenerateDishImageInputSchema,
    outputSchema: GenerateDishImageOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: generateDishImagePrompt(input).prompt,
    });
    return {imageUrl: media.url!};
  }
);
