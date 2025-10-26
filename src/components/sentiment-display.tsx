'use client';

import type { Sentiment } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { PieChart, Pie, Cell } from 'recharts';
import { useMemo } from 'react';

interface SentimentDisplayProps {
  sentiment: Sentiment;
}

export function SentimentDisplay({ sentiment }: SentimentDisplayProps) {
  const { positiveScore, negativeScore, neutralScore, summary } = sentiment;

  const chartData = useMemo(() => [
    { name: 'Positive', value: positiveScore, fill: 'var(--chart-1)' },
    { name: 'Negative', value: negativeScore, fill: 'var(--chart-2)' },
    { name: 'Neutral', value: neutralScore, fill: 'var(--chart-3)' },
  ], [positiveScore, negativeScore, neutralScore]);

  const chartConfig = {
    score: {
      label: 'Score',
    },
    positive: {
      label: 'Positive',
      color: 'hsl(var(--chart-1))',
    },
    negative: {
      label: 'Negative',
      color: 'hsl(var(--chart-2))',
    },
    neutral: {
      label: 'Neutral',
      color: 'hsl(var(--chart-3))',
    },
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Sentiment Analysis</CardTitle>
        <CardDescription>Based on recent news articles</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-4">
        <ChartContainer config={chartConfig} className="mx-auto aspect-square h-48 w-full">
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              innerRadius={60}
              strokeWidth={5}
            >
                {chartData.map((entry) => (
                    <Cell key={`cell-${entry.name}`} fill={entry.fill} />
                ))}
            </Pie>
          </PieChart>
        </ChartContainer>
        <div className="flex w-full justify-around text-sm">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full" style={{ backgroundColor: 'hsl(var(--chart-1))' }} />
            <span>Positive ({(positiveScore * 100).toFixed(0)}%)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full" style={{ backgroundColor: 'hsl(var(--chart-2))' }} />
            <span>Negative ({(negativeScore * 100).toFixed(0)}%)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full" style={{ backgroundColor: 'hsl(var(--chart-3))' }} />
            <span>Neutral ({(neutralScore * 100).toFixed(0)}%)</span>
          </div>
        </div>
        <p className="text-sm text-muted-foreground text-center mt-4">
            {summary}
        </p>
      </CardContent>
    </Card>
  );
}
