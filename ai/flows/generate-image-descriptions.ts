'use server';
/**
 * @fileOverview A Genkit flow for generating descriptive alt text and captions for images.
 *
 * - generateImageDescription - A function that handles the image description generation process.
 * - GenerateImageDescriptionInput - The input type for the generateImageDescription function.
 * - GenerateImageDescriptionOutput - The return type for the generateImageDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateImageDescriptionInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    )
});
export type GenerateImageDescriptionInput = z.infer<typeof GenerateImageDescriptionInputSchema>;

const GenerateImageDescriptionOutputSchema = z.object({
  altText: z
    .string()
    .describe(
      'A concise, descriptive alternative text for the image, suitable for screen readers. Max 125 characters.'
    ),
  caption: z
    .string()
    .describe(
      'A brief, engaging caption for the image, providing additional context. Max 250 characters.'
    ),
});
export type GenerateImageDescriptionOutput = z.infer<typeof GenerateImageDescriptionOutputSchema>;

export async function generateImageDescription(input: GenerateImageDescriptionInput): Promise<GenerateImageDescriptionOutput> {
  return generateImageDescriptionFlow(input);
}

const generateImageDescriptionPrompt = ai.definePrompt({
  name: 'generateImageDescriptionPrompt',
  input: {schema: GenerateImageDescriptionInputSchema},
  output: {schema: GenerateImageDescriptionOutputSchema},
  prompt: `You are an AI assistant specialized in generating descriptive text for images.

Generate an 'altText' and 'caption' for the provided image. The 'altText' should be concise and describe the visual content for accessibility purposes (max 125 characters). The 'caption' should be a brief, engaging description providing context for the image (max 250 characters).

Image: {{media url=photoDataUri}}`,
});

const generateImageDescriptionFlow = ai.defineFlow(
  {
    name: 'generateImageDescriptionFlow',
    inputSchema: GenerateImageDescriptionInputSchema,
    outputSchema: GenerateImageDescriptionOutputSchema,
  },
  async input => {
    const {output} = await generateImageDescriptionPrompt(input);
    return output!;
  }
);
