import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, jsonb, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const content = pgTable("content", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  key: varchar("key").notNull().unique(),
  translations: jsonb("translations").notNull(),
  createdAt: timestamp("created_at").default(sql`now()`),
  updatedAt: timestamp("updated_at").default(sql`now()`),
});

export const faqs = pgTable("faqs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  question: jsonb("question").notNull(),
  answer: jsonb("answer").notNull(),
  category: varchar("category"),
  order: integer("order").default(0),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").default(sql`now()`),
});

export const videos = pgTable("videos", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: jsonb("title").notNull(),
  description: jsonb("description").notNull(),
  videoUrl: text("video_url").notNull(),
  thumbnailUrl: text("thumbnail_url"),
  duration: varchar("duration"),
  category: varchar("category"),
  languages: jsonb("languages").notNull(),
  subtitles: jsonb("subtitles"),
  order: integer("order").default(0),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").default(sql`now()`),
});

export const banks = pgTable("banks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  code: varchar("code").unique(),
  isDbtEnabled: boolean("is_dbt_enabled").default(true),
  branches: jsonb("branches").notNull(),
  isActive: boolean("is_active").default(true),
});

export const scholarships = pgTable("scholarships", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: jsonb("name").notNull(),
  description: jsonb("description").notNull(),
  type: varchar("type").notNull(), // pre-matric, post-matric
  category: varchar("category"), // SC, ST, OBC, etc.
  minIncome: integer("min_income").default(0),
  maxIncome: integer("max_income"),
  minAmount: integer("min_amount"),
  maxAmount: integer("max_amount"),
  eligibilityCriteria: jsonb("eligibility_criteria").notNull(),
  applicationPeriod: jsonb("application_period").notNull(),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").default(sql`now()`),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertContentSchema = createInsertSchema(content).pick({
  key: true,
  translations: true,
});

export const insertFaqSchema = createInsertSchema(faqs).pick({
  question: true,
  answer: true,
  category: true,
  order: true,
});

export const insertVideoSchema = createInsertSchema(videos).pick({
  title: true,
  description: true,
  videoUrl: true,
  thumbnailUrl: true,
  duration: true,
  category: true,
  languages: true,
  subtitles: true,
  order: true,
});

export const insertBankSchema = createInsertSchema(banks).pick({
  name: true,
  code: true,
  isDbtEnabled: true,
  branches: true,
});

export const insertScholarshipSchema = createInsertSchema(scholarships).pick({
  name: true,
  description: true,
  type: true,
  category: true,
  minIncome: true,
  maxIncome: true,
  minAmount: true,
  maxAmount: true,
  eligibilityCriteria: true,
  applicationPeriod: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertContent = z.infer<typeof insertContentSchema>;
export type Content = typeof content.$inferSelect;
export type InsertFaq = z.infer<typeof insertFaqSchema>;
export type Faq = typeof faqs.$inferSelect;
export type InsertVideo = z.infer<typeof insertVideoSchema>;
export type Video = typeof videos.$inferSelect;
export type InsertBank = z.infer<typeof insertBankSchema>;
export type Bank = typeof banks.$inferSelect;
export type InsertScholarship = z.infer<typeof insertScholarshipSchema>;
export type Scholarship = typeof scholarships.$inferSelect;
