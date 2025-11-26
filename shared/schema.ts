import { sql } from "drizzle-orm";
import { pgTable, text, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const platformSchema = z.enum(["reddit", "hackernews", "twitter"]);
export type Platform = z.infer<typeof platformSchema>;

export const trendingItemSchema = z.object({
  id: z.string(),
  platform: platformSchema,
  title: z.string(),
  url: z.string(),
  score: z.number(),
  commentCount: z.number(),
  author: z.string().optional(),
  timePosted: z.string(),
  thumbnail: z.string().optional(),
});

export type TrendingItem = z.infer<typeof trendingItemSchema>;

export const trendingResponseSchema = z.object({
  items: z.array(trendingItemSchema),
  lastUpdated: z.string(),
});

export type TrendingResponse = z.infer<typeof trendingResponseSchema>;
