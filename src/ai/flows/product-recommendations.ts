// Product recommendations based on browsing history and purchase behavior.
'use server';

/**
 * @fileOverview A product recommendation AI agent.
 *
 * - productRecommendations - A function that handles the product recommendation process.
 * - ProductRecommendationsInput - The input type for the productRecommendations function.
 * - ProductRecommendationsOutput - The return type for the productRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProductRecommendationsInputSchema = z.object({
  browsingHistory: z
    .string()
    .describe('The user browsing history, as a comma separated list of product names.'),
  purchaseHistory: z
    .string()
    .describe('The user purchase history, as a comma separated list of product names.'),
  productCatalog: z
    .string()
    .describe('A list of available products, as a comma separated list of product names.'),
});
export type ProductRecommendationsInput = z.infer<
  typeof ProductRecommendationsInputSchema
>;

const ProductRecommendationsOutputSchema = z.object({
  recommendedProducts: z
    .string()
    .describe('A list of recommended products, as a comma separated list of product names.'),
});
export type ProductRecommendationsOutput = z.infer<
  typeof ProductRecommendationsOutputSchema
>;

export async function productRecommendations(
  input: ProductRecommendationsInput
): Promise<ProductRecommendationsOutput> {
  return productRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'productRecommendationsPrompt',
  input: {schema: ProductRecommendationsInputSchema},
  output: {schema: ProductRecommendationsOutputSchema},
  prompt: `You are an expert shopping assistant specializing in product recommendations.

You will use the user's browsing history, purchase history, and a product catalog to recommend products to the user.

User's Browsing History: {{{browsingHistory}}}
User's Purchase History: {{{purchaseHistory}}}
Product Catalog: {{{productCatalog}}}

Based on this information, recommend a list of products that the user might be interested in. Return the product names in a comma separated list.
`,
});

const productRecommendationsFlow = ai.defineFlow(
  {
    name: 'productRecommendationsFlow',
    inputSchema: ProductRecommendationsInputSchema,
    outputSchema: ProductRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
