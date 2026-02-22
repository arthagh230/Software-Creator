'use server';
/**
 * @fileOverview An AI writing assistant for generating and refining 'About' section content and professional titles.
 *
 * - generateAboutContent - A function that handles the content generation process.
 * - GenerateAboutContentInput - The input type for the generateAboutContent function.
 * - GenerateAboutContentOutput - The return type for the generateAboutContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAboutContentInputSchema = z.object({
  existingAboutContent: z
    .string()
    .optional()
    .describe(
      'Optional: The current "About" section content to refine or use as a base.'
    ),
  existingProfessionalTitle: z
    .string()
    .optional()
    .describe(
      'Optional: The current professional title to refine or use as a base.'
    ),
  keywords: z
    .array(z.string())
    .optional()
    .describe('Optional: Keywords or phrases to include or emphasize.'),
  tone: z
    .enum(['professional', 'friendly', 'concise', 'creative', 'formal'])
    .optional()
    .describe('Optional: The desired tone for the generated content.'),
  length: z
    .enum(['short', 'medium', 'long'])
    .optional()
    .describe('Optional: Desired length of the generated content.'),
});
export type GenerateAboutContentInput = z.infer<
  typeof GenerateAboutContentInputSchema
>;

const GenerateAboutContentOutputSchema = z.object({
  generatedAboutContent: z
    .string()
    .describe('The AI-generated or refined "About" section content.'),
  generatedProfessionalTitle: z
    .string()
    .describe('The AI-generated or refined professional title.'),
});
export type GenerateAboutContentOutput = z.infer<
  typeof GenerateAboutContentOutputSchema
>;

export async function generateAboutContent(
  input: GenerateAboutContentInput
): Promise<GenerateAboutContentOutput> {
  return generateAboutContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAboutContentPrompt',
  input: {schema: GenerateAboutContentInputSchema},
  output: {schema: GenerateAboutContentOutputSchema},
  prompt: `You are an AI writing assistant tasked with generating and refining content for a personal portfolio website's 'About' section and professional title.

Your goal is to create compelling and polished content based on the provided input.

Here is the current information:
{{#if existingAboutContent}}
Existing About Content: """{{{existingAboutContent}}}"""
{{else}}
No existing About Content provided.
{{/if}}

{{#if existingProfessionalTitle}}
Existing Professional Title: """{{{existingProfessionalTitle}}}"""
{{else}}
No existing Professional Title provided.
{{/if}}

Instructions:
- If existing content is provided, refine it to make it more impactful and clear.
- If no existing content is provided, generate new content from scratch.
- Ensure the output is compelling and professional.
{{#if keywords}}
- Incorporate the following keywords/phrases: {{#each keywords}} "{{{this}}}"{{/each}}.
{{/if}}
{{#if tone}}
- Adopt a {{tone}} tone.
{{/if}}
{{#if length}}
- Aim for a {{length}} length for the about content.
{{/if}}

Provide the refined or newly generated 'About' content and professional title in JSON format, strictly adhering to the output schema.`,
});

const generateAboutContentFlow = ai.defineFlow(
  {
    name: 'generateAboutContentFlow',
    inputSchema: GenerateAboutContentInputSchema,
    outputSchema: GenerateAboutContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('Failed to generate content: Output was null or undefined');
    }
    return output;
  }
);
