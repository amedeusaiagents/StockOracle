export type Sentiment = {
  positiveScore: number;
  negativeScore: number;
  neutralScore: number;
  summary: string;
};

export type NewsArticle = {
  title: string;
  source: string;
  url: string;
  publishedAt: string;
};

export type StockDataPoint = {
  date: string;
  price: number;
  type: 'historical' | 'predicted';
};

export type StockData = {
  ticker: string;
  sentiment: Sentiment;
  news: NewsArticle[];
  historicalData: StockDataPoint[];
  prediction: {
    price: string;
    trend: StockDataPoint[];
  };
};
