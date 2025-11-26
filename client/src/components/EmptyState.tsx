import { TrendingUp, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  filter: string;
  onRefresh?: () => void;
}

export function EmptyState({ filter, onRefresh }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center" data-testid="empty-state">
      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-6">
        <TrendingUp className="w-8 h-8 text-muted-foreground" />
      </div>
      
      <h3 className="text-2xl font-semibold mb-2 text-foreground">
        No trending content found
      </h3>
      
      <p className="text-muted-foreground mb-6 max-w-md">
        {filter === "all"
          ? "Unable to load trending content at the moment. Please try again."
          : `No trending content available for ${filter}. Try a different platform or refresh.`}
      </p>

      {onRefresh && (
        <Button onClick={onRefresh} variant="outline" data-testid="button-refresh-empty">
          <RefreshCw className="w-4 h-4 mr-2" />
          Refresh
        </Button>
      )}
    </div>
  );
}
