'use client';

import { useState } from 'react';
import type { StockData } from '@/lib/types';
import { getStockData } from '@/app/actions';
import { StockSearch } from '@/components/stock-search';
import { SentimentDisplay } from '@/components/sentiment-display';
import { NewsFeed } from '@/components/news-feed';
import { StockChart } from '@/components/stock-chart';
import { Icons } from '@/components/icons';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from "@/hooks/use-toast";
import { Separator } from '@/components/ui/separator';

export default function Home() {
  const [stockData, setStockData] = useState<StockData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSearch = async (ticker: string) => {
    if (!ticker) return;
    setIsLoading(true);
    setStockData(null);
    try {
      const data = await getStockData(ticker);
      setStockData(data);
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to fetch stock data. The AI model may be unavailable or the ticker is invalid. Please try again later.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const InitialState = () => (
    <div className="flex flex-col items-center justify-center h-full text-center">
      <Icons.logo className="h-16 w-16 mb-4 text-primary" />
      <h2 className="text-2xl font-bold mb-2">Welcome to StockOracle</h2>
      <p className="text-muted-foreground">Enter a stock ticker symbol to begin your analysis.</p>
    </div>
  );

  const LoadingState = () => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-full">
      <div className="lg:col-span-1 flex flex-col gap-8">
        <Card>
          <CardContent className="p-6">
            <Skeleton className="h-10 w-full" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <Skeleton className="h-40 w-full" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <Skeleton className="h-64 w-full" />
          </CardContent>
        </Card>
      </div>
      <div className="lg:col-span-2">
        <Card className="h-[500px]">
          <CardContent className="p-6 h-full">
            <Skeleton className="h-full w-full" />
          </CardContent>
        </Card>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center">
          <div className="flex items-center gap-2">
            <Icons.logo className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold">StockOracle</span>
          </div>
        </div>
      </header>
      <main className="flex-1 container py-8">
        <div className="flex flex-col gap-8">
          <StockSearch onSearch={handleSearch} isLoading={isLoading} />
          <Separator />
          <div className="min-h-[600px]">
            {isLoading ? (
              <LoadingState />
            ) : stockData ? (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 flex flex-col gap-8">
                  <SentimentDisplay sentiment={stockData.sentiment} />
                  <NewsFeed news={stockData.news} />
                </div>
                <div className="lg:col-span-2">
                  <StockChart 
                    historicalData={stockData.historicalData}
                    predictionTrend={stockData.prediction.trend}
                    ticker={stockData.ticker}
                  />
                </div>
              </div>
            ) : (
              <InitialState />
            )}
          </div>
        </div>
      </main>
      <footer className="py-6 md:px-8 md:py-0 border-t">
        <div className="container flex flex-col items-center justify-center gap-4 md:h-24 md:flex-row">
          <p className="text-balance text-center text-sm leading-loose text-muted-foreground">
            Built with AI. All data is for informational purposes only.
          </p>
        </div>
      </footer>
    </div>
  );
}
