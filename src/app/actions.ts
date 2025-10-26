'use server';

import { analyzeNewsSentiment } from '@/ai/flows/sentiment-analysis-from-news';
import { predictStockPrice } from '@/ai/flows/stock-price-prediction';
import type { StockData, StockDataPoint, NewsArticle } from '@/lib/types';
import { subDays, format, addDays } from 'date-fns';

function generateHistoricalData(ticker: string): StockDataPoint[] {
  const data: StockDataPoint[] = [];
  const today = new Date();
  let currentPrice = 100 + Math.random() * 200; // Start with a random base price

  for (let i = 365; i > 0; i--) {
    const date = subDays(today, i);
    const fluctuation = (Math.random() - 0.5) * 10;
    currentPrice += fluctuation;
    if (currentPrice < 10) currentPrice = 10; // Ensure price doesn't go too low
    
    data.push({
      date: format(date, 'yyyy-MM-dd'),
      price: parseFloat(currentPrice.toFixed(2)),
      type: 'historical',
    });
  }
  return data;
}

function generatePredictionTrend(
  historicalData: StockDataPoint[],
  predictedPriceStr: string
): StockDataPoint[] {
  if (historicalData.length === 0) return [];

  const lastHistoricalPoint = historicalData[historicalData.length - 1];
  const lastPrice = lastHistoricalPoint.price;
  const lastDate = new Date(lastHistoricalPoint.date);
  
  const predictedPrice = parseFloat(predictedPriceStr.replace(/[^0-9.-]+/g,""));

  if (isNaN(predictedPrice)) {
    console.error("Invalid predicted price format:", predictedPriceStr);
    // Return a flat trend if prediction is invalid
    return Array.from({ length: 30 }, (_, i) => ({
        date: format(addDays(lastDate, i + 1), 'yyyy-MM-dd'),
        price: lastPrice,
        type: 'predicted'
    }));
  }

  const trend: StockDataPoint[] = [];
  const daysToPredict = 30;

  for (let i = 1; i <= daysToPredict; i++) {
    const date = addDays(lastDate, i);
    // Linear interpolation
    const price = lastPrice + (predictedPrice - lastPrice) * (i / daysToPredict);
    trend.push({
      date: format(date, 'yyyy-MM-dd'),
      price: parseFloat(price.toFixed(2)),
      type: 'predicted'
    });
  }
  return trend;
}

function generateNewsFeed(ticker: string): NewsArticle[] {
    const today = new Date();
    return [
        {
            title: `${ticker} surges on strong earnings report`,
            source: "Market Watchers",
            url: "#",
            publishedAt: format(subDays(today, 1), 'yyyy-MM-dd'),
        },
        {
            title: `Analysts upgrade ${ticker} to 'Strong Buy'`,
            source: "Financial Times",
            url: "#",
            publishedAt: format(subDays(today, 2), 'yyyy-MM-dd'),
        },
        {
            title: `Is ${ticker} the next big thing in tech?`,
            source: "Tech Insights",
            url: "#",
            publishedAt: format(subDays(today, 3), 'yyyy-MM-dd'),
        },
        {
            title: "Market volatility impacts ${ticker} stock",
            source: "Reuters",
            url: "#",
            publishedAt: format(subDays(today, 4), 'yyyy-MM-dd'),
        },
        {
            title: `${ticker} announces new product line`,
            source: "Company Press Release",
            url: "#",
            publishedAt: format(subDays(today, 5), 'yyyy-MM-dd'),
        },
    ];
}


export async function getStockData(ticker: string): Promise<StockData> {
  const upperTicker = ticker.toUpperCase();

  const [sentimentResult, predictionResult] = await Promise.all([
    analyzeNewsSentiment({ ticker: upperTicker }),
    predictStockPrice({ ticker: upperTicker })
  ]);

  if (!sentimentResult || !predictionResult) {
    throw new Error('Failed to get data from AI models.');
  }

  const historicalData = generateHistoricalData(upperTicker);
  const predictionTrend = generatePredictionTrend(historicalData, predictionResult.prediction);
  const news = generateNewsFeed(upperTicker);

  return {
    ticker: upperTicker,
    sentiment: sentimentResult,
    prediction: {
        price: predictionResult.prediction,
        trend: predictionTrend
    },
    historicalData,
    news,
  };
}
