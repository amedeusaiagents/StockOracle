'use client';

import type { StockDataPoint } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';
import { useMemo } from 'react';

interface StockChartProps {
  historicalData: StockDataPoint[];
  predictionTrend: StockDataPoint[];
  ticker: string;
}

export function StockChart({ historicalData, predictionTrend, ticker }: StockChartProps) {
  const chartData = useMemo(() => [...historicalData, ...predictionTrend], [historicalData, predictionTrend]);

  const chartConfig = {
    price: {
      label: "Price (USD)",
    },
    historical: {
      label: "Historical",
      color: "hsl(var(--chart-4))",
    },
    predicted: {
      label: "Predicted",
      color: "hsl(var(--chart-1))",
    },
  };

  const domainMin = Math.min(...chartData.map(d => d.price)) * 0.95;
  const domainMax = Math.max(...chartData.map(d => d.price)) * 1.05;

  return (
    <Card>
      <CardHeader>
        <CardTitle>{ticker} Performance</CardTitle>
        <CardDescription>Historical data with AI-predicted trend for the next 30 days.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="aspect-video h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={chartData}
              margin={{ top: 20, right: 20, left: 20, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border) / 0.5)" />
              <XAxis 
                dataKey="date" 
                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} 
                tickLine={{ stroke: 'hsl(var(--muted-foreground))' }}
                axisLine={{ stroke: 'hsl(var(--muted-foreground))' }}
                tickFormatter={(val) => {
                    const date = new Date(val);
                    return date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
                }}
                minTickGap={60}
              />
              <YAxis 
                domain={[domainMin, domainMax]}
                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} 
                tickLine={{ stroke: 'hsl(var(--muted-foreground))' }}
                axisLine={{ stroke: 'hsl(var(--muted-foreground))' }}
                tickFormatter={(val) => `$${val.toFixed(0)}`}
                orientation="right"
              />
              <ChartTooltip
                cursor={{ stroke: 'hsl(var(--border))', strokeDasharray: '3 3' }}
                content={
                  <ChartTooltipContent 
                    indicator="dot"
                    labelFormatter={(label, payload) => {
                        return payload[0]?.payload.date ? new Date(payload[0].payload.date).toLocaleDateString() : '';
                    }}
                    formatter={(value, name) => (
                        <div className="flex flex-col">
                            <span className="capitalize text-muted-foreground">{name}</span>
                            <span className="font-bold">${(value as number).toFixed(2)}</span>
                        </div>
                    )}
                  />
                }
              />
              <Line
                data={historicalData}
                type="monotone"
                dataKey="price"
                name="historical"
                stroke="var(--color-historical)"
                strokeWidth={2}
                dot={false}
              />
              <Line
                data={predictionTrend}
                type="monotone"
                dataKey="price"
                name="predicted"
                stroke="var(--color-predicted)"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={{ r: 2, fill: 'var(--color-predicted)' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
