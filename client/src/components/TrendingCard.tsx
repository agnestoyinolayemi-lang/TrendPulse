import { type TrendingItem } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowBigUp, MessageCircle, Clock } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

const platformConfig = {
  reddit: {
    name: "Reddit",
    color: "bg-orange-500 text-white",
  },
  hackernews: {
    name: "Hacker News",
    color: "bg-amber-600 text-white",
  },
  twitter: {
    name: "Twitter",
    color: "bg-blue-500 text-white",
  },
};

interface TrendingCardProps {
  item: TrendingItem;
}

export function TrendingCard({ item }: TrendingCardProps) {
  const config = platformConfig[item.platform];
  
  const handleClick = () => {
    window.open(item.url, "_blank", "noopener,noreferrer");
  };

  const timeAgo = formatDistanceToNow(new Date(item.timePosted), {
    addSuffix: true,
  });

  return (
    <Card
      className="p-6 cursor-pointer transition-transform hover:-translate-y-0.5 hover-elevate active-elevate-2 border border-card-border"
      onClick={handleClick}
      data-testid={`card-trending-${item.id}`}
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-2">
          <Badge
            className={`${config.color} rounded-full px-3 py-1 text-xs font-semibold uppercase no-default-hover-elevate no-default-active-elevate`}
            data-testid={`badge-platform-${item.platform}`}
          >
            {config.name}
          </Badge>
        </div>

        <h3
          className="font-semibold text-lg leading-snug line-clamp-2 text-foreground"
          data-testid={`text-title-${item.id}`}
        >
          {item.title}
        </h3>

        <div className="flex items-center gap-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5" data-testid={`text-score-${item.id}`}>
            <ArrowBigUp className="w-4 h-4" />
            <span className="font-medium">{item.score.toLocaleString()}</span>
          </div>

          <div className="flex items-center gap-1.5" data-testid={`text-comments-${item.id}`}>
            <MessageCircle className="w-4 h-4" />
            <span className="font-medium">{item.commentCount.toLocaleString()}</span>
          </div>

          <div className="flex items-center gap-1.5" data-testid={`text-time-${item.id}`}>
            <Clock className="w-4 h-4" />
            <span className="font-medium">{timeAgo}</span>
          </div>
        </div>

        {item.author && (
          <div className="text-sm text-muted-foreground" data-testid={`text-author-${item.id}`}>
            by {item.author}
          </div>
        )}
      </div>
    </Card>
  );
}
