import type { Express } from "express";
import { createServer, type Server } from "http";
import { type TrendingItem, type TrendingResponse } from "@shared/schema";

interface CacheEntry {
  data: TrendingResponse;
  timestamp: number;
}

const CACHE_TTL = 5 * 60 * 1000;
let cacheData: CacheEntry | null = null;

async function fetchRedditTrending(): Promise<TrendingItem[]> {
  try {
    const response = await fetch("https://www.reddit.com/r/all/hot.json?limit=15");
    if (!response.ok) {
      console.error("Reddit API error:", response.status);
      return [];
    }
    
    const data = await response.json();
    const posts = data.data?.children || [];
    
    return posts.map((post: any) => {
      const postData = post.data;
      return {
        id: `reddit-${postData.id}`,
        platform: "reddit" as const,
        title: postData.title,
        url: `https://reddit.com${postData.permalink}`,
        score: postData.ups || 0,
        commentCount: postData.num_comments || 0,
        author: postData.author,
        timePosted: new Date(postData.created_utc * 1000).toISOString(),
        thumbnail: postData.thumbnail && postData.thumbnail.startsWith("http") 
          ? postData.thumbnail 
          : undefined,
      };
    });
  } catch (error) {
    console.error("Error fetching Reddit data:", error);
    return [];
  }
}

async function fetchHackerNewsTrending(): Promise<TrendingItem[]> {
  try {
    const topStoriesResponse = await fetch(
      "https://hacker-news.firebaseio.com/v0/topstories.json"
    );
    
    if (!topStoriesResponse.ok) {
      console.error("Hacker News API error:", topStoriesResponse.status);
      return [];
    }
    
    const storyIds = await topStoriesResponse.json();
    const topIds = storyIds.slice(0, 15);
    
    const storyPromises = topIds.map(async (id: number) => {
      const response = await fetch(
        `https://hacker-news.firebaseio.com/v0/item/${id}.json`
      );
      if (!response.ok) return null;
      return response.json();
    });
    
    const stories = await Promise.all(storyPromises);
    
    return stories
      .filter((story) => story && story.type === "story")
      .map((story) => ({
        id: `hn-${story.id}`,
        platform: "hackernews" as const,
        title: story.title,
        url: story.url || `https://news.ycombinator.com/item?id=${story.id}`,
        score: story.score || 0,
        commentCount: story.descendants || 0,
        author: story.by,
        timePosted: new Date(story.time * 1000).toISOString(),
      }));
  } catch (error) {
    console.error("Error fetching Hacker News data:", error);
    return [];
  }
}

async function fetchAllTrending(): Promise<TrendingResponse> {
  const now = Date.now();
  
  if (cacheData && now - cacheData.timestamp < CACHE_TTL) {
    return cacheData.data;
  }
  
  const [redditItems, hnItems] = await Promise.all([
    fetchRedditTrending(),
    fetchHackerNewsTrending(),
  ]);
  
  const allItems = [...redditItems, ...hnItems];
  
  allItems.sort((a, b) => b.score - a.score);
  
  const response: TrendingResponse = {
    items: allItems,
    lastUpdated: new Date().toISOString(),
  };
  
  cacheData = {
    data: response,
    timestamp: now,
  };
  
  return response;
}

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/trending", async (req, res) => {
    try {
      const data = await fetchAllTrending();
      res.json(data);
    } catch (error) {
      console.error("Error in /api/trending:", error);
      res.status(500).json({ 
        error: "Failed to fetch trending content",
        items: [],
        lastUpdated: new Date().toISOString(),
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
