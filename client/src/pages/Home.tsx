import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { type TrendingResponse, type Platform } from "@shared/schema";
import { TrendingCard } from "@/components/TrendingCard";
import { FilterPills } from "@/components/FilterPills";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import { EmptyState } from "@/components/EmptyState";
import { AdBanner } from "@/components/AdBanner";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { ThemeToggle } from "@/components/ThemeToggle";
import { RefreshCw, TrendingUp } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

type FilterOption = Platform | "all";

export default function Home() {
  const [filter, setFilter] = useState<FilterOption>("all");
  const [autoRefresh, setAutoRefresh] = useState(false);

  const { data, isLoading, refetch, isFetching, error, isError } = useQuery<TrendingResponse>({
    queryKey: ["/api/trending"],
    refetchInterval: autoRefresh ? 30000 : false,
    retry: 2,
  });

  const filteredItems = data?.items.filter((item) => {
    if (filter === "all") return true;
    return item.platform === filter;
  }) ?? [];

  const lastUpdated = data?.lastUpdated
    ? formatDistanceToNow(new Date(data.lastUpdated), { addSuffix: true })
    : null;

  const handleRefresh = () => {
    refetch();
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-primary-foreground" />
              </div>
              <h1 className="text-2xl font-bold text-foreground" data-testid="text-app-title">
                TrendHub
              </h1>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Switch
                  id="auto-refresh"
                  checked={autoRefresh}
                  onCheckedChange={setAutoRefresh}
                  data-testid="switch-auto-refresh"
                />
                <Label htmlFor="auto-refresh" className="text-sm font-medium cursor-pointer">
                  Auto-refresh
                </Label>
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={handleRefresh}
                disabled={isFetching}
                data-testid="button-refresh-header"
              >
                <RefreshCw className={`w-4 h-4 mr-2 ${isFetching ? "animate-spin" : ""}`} />
                Refresh
              </Button>

              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 md:px-8 py-8">
        <div className="mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <FilterPills selected={filter} onSelect={setFilter} />
          
          {lastUpdated && !isLoading && (
            <p className="text-sm text-muted-foreground" data-testid="text-last-updated">
              Updated {lastUpdated}
            </p>
          )}
        </div>

        {isLoading ? (
          <LoadingSkeleton />
        ) : isError ? (
          <div className="flex flex-col items-center justify-center py-16 px-6 text-center" data-testid="error-state">
            <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mb-6">
              <TrendingUp className="w-8 h-8 text-destructive" />
            </div>
            
            <h3 className="text-2xl font-semibold mb-2 text-foreground">
              Failed to load trending content
            </h3>
            
            <p className="text-muted-foreground mb-6 max-w-md">
              Unable to fetch trending content at the moment. This might be due to network issues or API rate limits. Please try again.
            </p>

            <Button onClick={handleRefresh} variant="outline" data-testid="button-refresh-error">
              <RefreshCw className={`w-4 h-4 mr-2 ${isFetching ? "animate-spin" : ""}`} />
              Try Again
            </Button>
          </div>
        ) : filteredItems.length === 0 ? (
          <EmptyState filter={filter} onRefresh={handleRefresh} />
        ) : (
          <>
            <AdBanner 
              slot="top-banner" 
              format="horizontal" 
              className="mb-6 h-24" 
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item, index) => (
                <>
                  <TrendingCard key={item.id} item={item} />
                  {(index + 1) % 6 === 0 && index < filteredItems.length - 1 && (
                    <div key={`ad-${index}`} className="col-span-1 md:col-span-2 lg:col-span-3">
                      <AdBanner 
                        slot="in-feed" 
                        format="horizontal" 
                        className="h-24" 
                      />
                    </div>
                  )}
                </>
              ))}
            </div>
          </>
        )}
      </main>

      <footer className="border-t border-border mt-16">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-6">
          <AdBanner 
            slot="footer-banner" 
            format="horizontal" 
            className="mb-6 h-24" 
          />
          <p className="text-center text-sm text-muted-foreground">
            Real-time trending content from Reddit, Hacker News, and Twitter
          </p>
        </div>
      </footer>
    </div>
  );
}
