'use client';

import type { NewsArticle } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { ExternalLink } from 'lucide-react';

interface NewsFeedProps {
  news: NewsArticle[];
}

export function NewsFeed({ news }: NewsFeedProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent News</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-72 w-full">
          <div className="space-y-4">
            {news.map((article, index) => (
              <div key={index}>
                <a href={article.url} target="_blank" rel="noopener noreferrer" className="group block">
                  <h4 className="font-semibold text-sm group-hover:text-primary transition-colors">{article.title}</h4>
                  <div className="text-xs text-muted-foreground flex items-center justify-between mt-1">
                    <span>{article.source} &middot; {article.publishedAt}</span>
                    <ExternalLink className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </a>
                {index < news.length - 1 && <Separator className="mt-4" />}
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
