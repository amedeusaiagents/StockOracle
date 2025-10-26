'use server';

/**
 * @fileOverview A stock price prediction AI agent.
 *
 * - predictStockPrice - A function that handles the stock price prediction process.
 * - PredictStockPriceInput - The input type for the predictStockPrice function.
 * - PredictStockPriceOutput - The return type for the predictStockPrice function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictStockPriceInputSchema = z.object({
  ticker: z.string().describe('The stock ticker symbol.'),
});
export type PredictStockPriceInput = z.infer<typeof PredictStockPriceInputSchema>;

const PredictStockPriceOutputSchema = z.object({
  prediction: z.string().describe('The predicted future stock price.'),
});
export type PredictStockPriceOutput = z.infer<typeof PredictStockPriceOutputSchema>;

export async function predictStockPrice(input: PredictStockPriceInput): Promise<PredictStockPriceOutput> {
  return predictStockPriceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictStockPricePrompt',
  input: {schema: PredictStockPriceInputSchema},
  output: {schema: PredictStockPriceOutputSchema},
  prompt: `You are a financial expert specializing in stock price prediction.

  Based on historical data and current market trends, provide a future stock price prediction for the given ticker symbol.

  Ticker Symbol: {{{ticker}}}
  `,
});

const predictStockPriceFlow = ai.defineFlow(
  {
    name: 'predictStockPriceFlow',
    inputSchema: PredictStockPriceInputSchema,
    outputSchema: PredictStockPriceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
