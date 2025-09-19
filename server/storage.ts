import { 
  users, content, faqs, videos, banks, scholarships,
  type User, type InsertUser, type Content, type InsertContent,
  type Faq, type InsertFaq, type Video, type InsertVideo,
  type Bank, type InsertBank, type Scholarship, type InsertScholarship
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc } from "drizzle-orm";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Content methods
  getContent(key: string): Promise<Content | undefined>;
  getAllContent(): Promise<Content[]>;
  createContent(content: InsertContent): Promise<Content>;
  updateContent(key: string, translations: any): Promise<Content>;
  
  // FAQ methods
  getAllFaqs(): Promise<Faq[]>;
  getFaqsByCategory(category: string): Promise<Faq[]>;
  createFaq(faq: InsertFaq): Promise<Faq>;
  
  // Video methods
  getAllVideos(): Promise<Video[]>;
  getVideosByCategory(category: string): Promise<Video[]>;
  createVideo(video: InsertVideo): Promise<Video>;
  
  // Bank methods
  getAllBanks(): Promise<Bank[]>;
  getDbtBanks(): Promise<Bank[]>;
  createBank(bank: InsertBank): Promise<Bank>;
  
  // Scholarship methods
  getAllScholarships(): Promise<Scholarship[]>;
  getScholarshipsByType(type: string): Promise<Scholarship[]>;
  createScholarship(scholarship: InsertScholarship): Promise<Scholarship>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async getContent(key: string): Promise<Content | undefined> {
    const [contentItem] = await db.select().from(content).where(eq(content.key, key));
    return contentItem || undefined;
  }

  async getAllContent(): Promise<Content[]> {
    return await db.select().from(content);
  }

  async createContent(contentData: InsertContent): Promise<Content> {
    const [contentItem] = await db
      .insert(content)
      .values(contentData)
      .returning();
    return contentItem;
  }

  async updateContent(key: string, translations: any): Promise<Content> {
    const [contentItem] = await db
      .update(content)
      .set({ translations, updatedAt: new Date() })
      .where(eq(content.key, key))
      .returning();
    return contentItem;
  }

  async getAllFaqs(): Promise<Faq[]> {
    return await db.select().from(faqs)
      .where(eq(faqs.isActive, true))
      .orderBy(faqs.order);
  }

  async getFaqsByCategory(category: string): Promise<Faq[]> {
    return await db.select().from(faqs)
      .where(and(eq(faqs.category, category), eq(faqs.isActive, true)))
      .orderBy(faqs.order);
  }

  async createFaq(faqData: InsertFaq): Promise<Faq> {
    const [faq] = await db
      .insert(faqs)
      .values(faqData)
      .returning();
    return faq;
  }

  async getAllVideos(): Promise<Video[]> {
    return await db.select().from(videos)
      .where(eq(videos.isActive, true))
      .orderBy(videos.order);
  }

  async getVideosByCategory(category: string): Promise<Video[]> {
    return await db.select().from(videos)
      .where(and(eq(videos.category, category), eq(videos.isActive, true)))
      .orderBy(videos.order);
  }

  async createVideo(videoData: InsertVideo): Promise<Video> {
    const [video] = await db
      .insert(videos)
      .values(videoData)
      .returning();
    return video;
  }

  async getAllBanks(): Promise<Bank[]> {
    return await db.select().from(banks)
      .where(eq(banks.isActive, true));
  }

  async getDbtBanks(): Promise<Bank[]> {
    return await db.select().from(banks)
      .where(and(eq(banks.isActive, true), eq(banks.isDbtEnabled, true)));
  }

  async createBank(bankData: InsertBank): Promise<Bank> {
    const [bank] = await db
      .insert(banks)
      .values(bankData)
      .returning();
    return bank;
  }

  async getAllScholarships(): Promise<Scholarship[]> {
    return await db.select().from(scholarships)
      .where(eq(scholarships.isActive, true))
      .orderBy(desc(scholarships.createdAt));
  }

  async getScholarshipsByType(type: string): Promise<Scholarship[]> {
    return await db.select().from(scholarships)
      .where(and(eq(scholarships.type, type), eq(scholarships.isActive, true)));
  }

  async createScholarship(scholarshipData: InsertScholarship): Promise<Scholarship> {
    const [scholarship] = await db
      .insert(scholarships)
      .values(scholarshipData)
      .returning();
    return scholarship;
  }
}

export const storage = new DatabaseStorage();
