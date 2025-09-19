import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertFaqSchema, insertVideoSchema, insertBankSchema, insertScholarshipSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Content routes
  app.get("/api/content", async (req, res) => {
    try {
      const contentItems = await storage.getAllContent();
      res.json(contentItems);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch content" });
    }
  });

  app.get("/api/content/:key", async (req, res) => {
    try {
      const { key } = req.params;
      const contentItem = await storage.getContent(key);
      if (!contentItem) {
        return res.status(404).json({ error: "Content not found" });
      }
      res.json(contentItem);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch content" });
    }
  });

  // FAQ routes
  app.get("/api/faqs", async (req, res) => {
    try {
      const { category } = req.query;
      let faqList;
      if (category) {
        faqList = await storage.getFaqsByCategory(category as string);
      } else {
        faqList = await storage.getAllFaqs();
      }
      res.json(faqList);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch FAQs" });
    }
  });

  app.post("/api/faqs", async (req, res) => {
    try {
      const validatedData = insertFaqSchema.parse(req.body);
      const faq = await storage.createFaq(validatedData);
      res.status(201).json(faq);
    } catch (error) {
      res.status(400).json({ error: "Invalid FAQ data" });
    }
  });

  // Video routes
  app.get("/api/videos", async (req, res) => {
    try {
      const { category } = req.query;
      let videoList;
      if (category) {
        videoList = await storage.getVideosByCategory(category as string);
      } else {
        videoList = await storage.getAllVideos();
      }
      res.json(videoList);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch videos" });
    }
  });

  app.post("/api/videos", async (req, res) => {
    try {
      const validatedData = insertVideoSchema.parse(req.body);
      const video = await storage.createVideo(validatedData);
      res.status(201).json(video);
    } catch (error) {
      res.status(400).json({ error: "Invalid video data" });
    }
  });

  // Bank routes
  app.get("/api/banks", async (req, res) => {
    try {
      const { dbtOnly } = req.query;
      let bankList;
      if (dbtOnly === 'true') {
        bankList = await storage.getDbtBanks();
      } else {
        bankList = await storage.getAllBanks();
      }
      res.json(bankList);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch banks" });
    }
  });

  app.post("/api/banks", async (req, res) => {
    try {
      const validatedData = insertBankSchema.parse(req.body);
      const bank = await storage.createBank(validatedData);
      res.status(201).json(bank);
    } catch (error) {
      res.status(400).json({ error: "Invalid bank data" });
    }
  });

  // Scholarship routes
  app.get("/api/scholarships", async (req, res) => {
    try {
      const { type } = req.query;
      let scholarshipList;
      if (type) {
        scholarshipList = await storage.getScholarshipsByType(type as string);
      } else {
        scholarshipList = await storage.getAllScholarships();
      }
      res.json(scholarshipList);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch scholarships" });
    }
  });

  app.post("/api/scholarships", async (req, res) => {
    try {
      const validatedData = insertScholarshipSchema.parse(req.body);
      const scholarship = await storage.createScholarship(validatedData);
      res.status(201).json(scholarship);
    } catch (error) {
      res.status(400).json({ error: "Invalid scholarship data" });
    }
  });

  // Account status checker (mock endpoint for demonstration)
  app.post("/api/check-account-status", async (req, res) => {
    try {
      const { aadhaarNumber, accountNumber } = req.body;
      
      if (!aadhaarNumber || !accountNumber) {
        return res.status(400).json({ error: "Aadhaar number and account number are required" });
      }

      // In a real implementation, this would integrate with actual banking APIs
      // For demonstration, return a success status
      const status = {
        isDbtenabled: true,
        aadhaarSeeded: true,
        accountActive: true,
        message: "Your account is ready for scholarship disbursement",
        nextSteps: [
          "Account is properly configured for DBT",
          "Aadhaar is successfully seeded",
          "Ready to receive scholarship payments"
        ]
      };

      res.json(status);
    } catch (error) {
      res.status(500).json({ error: "Failed to check account status" });
    }
  });

  // Eligibility calculator
  app.post("/api/calculate-eligibility", async (req, res) => {
    try {
      const { educationLevel, category, annualIncome } = req.body;
      
      if (!educationLevel || !category || annualIncome === undefined) {
        return res.status(400).json({ error: "All fields are required" });
      }

      const scholarships = await storage.getAllScholarships();
      const eligibleScholarships = scholarships.filter(scholarship => {
        const matchesType = scholarship.type === educationLevel;
        const matchesCategory = !scholarship.category || scholarship.category === category;
        const matchesIncome = (!scholarship.maxIncome || annualIncome <= scholarship.maxIncome) && 
                             (!scholarship.minIncome || annualIncome >= scholarship.minIncome);
        
        return matchesType && matchesCategory && matchesIncome;
      });

      res.json({
        eligible: eligibleScholarships.length > 0,
        scholarships: eligibleScholarships,
        totalAmount: eligibleScholarships.reduce((sum, s) => sum + (s.maxAmount || 0), 0)
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to calculate eligibility" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
