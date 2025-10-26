'use server';

/**
 * @fileOverview Analyzes the sentiment of recent news articles related to a given stock ticker.
 *
 * - analyzeNewsSentiment - A function that analyzes news sentiment for a stock ticker.
 * - AnalyzeNewsSentimentInput - The input type for the analyzeNewsSentiment function.
 * - AnalyzeNewsSentimentOutput - The return type for the analyzeNewsSentiment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeNewsSentimentInputSchema = z.object({
  ticker: z.string().describe('The stock ticker symbol to analyze.'),
});
export type AnalyzeNewsSentimentInput = z.infer<typeof AnalyzeNewsSentimentInputSchema>;

const AnalyzeNewsSentimentOutputSchema = z.object({
  positiveScore: z.number().describe('The positive sentiment score (0-1).'),
  negativeScore: z.number().describe('The negative sentiment score (0-1).'),
  neutralScore: z.number().describe('The neutral sentiment score (0-1).'),
  summary: z.string().describe('A summary of the news sentiment.'),
});
export type AnalyzeNewsSentimentOutput = z.infer<typeof AnalyzeNewsSentimentOutputSchema>;

export async function analyzeNewsSentiment(input: AnalyzeNewsSentimentInput): Promise<AnalyzeNewsSentimentOutput> {
  return analyzeNewsSentimentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeNewsSentimentPrompt',
  input: {schema: AnalyzeNewsSentimentInputSchema},
  output: {schema: AnalyzeNewsSentimentOutputSchema},
  prompt: `You are a financial analyst specializing in sentiment analysis of news articles related to stocks.

  Analyze the sentiment of recent news articles related to the stock ticker {{{ticker}}}.
  Provide a positive, negative, and neutral sentiment score between 0 and 1. Also provide a short summary of the news sentiment.

  Output:
  Positive Score: (0-1)
  Negative Score: (0-1)
  Neutral Score: (0-1)
  Summary: [A short summary of the overall news sentiment] `,
});

const analyzeNewsSentimentFlow = ai.defineFlow(
  {
    name: 'analyzeNewsSentimentFlow',
    inputSchema: AnalyzeNewsSentimentInputSchema,
    outputSchema: AnalyzeNewsSentimentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
