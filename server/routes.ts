import type { Express } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import { storage } from "./storage";
import { insertReceiptSchema, insertReceiptItemSchema, insertBudgetSchema } from "@shared/schema";
import { z } from "zod";

const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Get receipts
  app.get("/api/receipts", async (req, res) => {
    try {
      const receipts = await storage.getReceiptsWithItems();
      res.json(receipts);
    } catch (error) {
      console.error("Error fetching receipts:", error);
      res.status(500).json({ message: "Failed to fetch receipts" });
    }
  });

  // Get single receipt
  app.get("/api/receipts/:id", async (req, res) => {
    try {
      const receipt = await storage.getReceipt(req.params.id);
      if (!receipt) {
        return res.status(404).json({ message: "Receipt not found" });
      }
      
      const items = await storage.getReceiptItems(receipt.id);
      res.json({ ...receipt, items });
    } catch (error) {
      console.error("Error fetching receipt:", error);
      res.status(500).json({ message: "Failed to fetch receipt" });
    }
  });

  // Create receipt with OCR processing
  app.post("/api/receipts", upload.single("image"), async (req, res) => {
    try {
      const body = req.body;
      const receiptData = insertReceiptSchema.parse(body);
      
      const receipt = await storage.createReceipt(receiptData);
      
      // If items are provided, create them
      if (body.items && Array.isArray(body.items)) {
        for (const itemData of body.items) {
          const item = insertReceiptItemSchema.parse({
            ...itemData,
            receiptId: receipt.id
          });
          await storage.createReceiptItem(item);
        }
      }
      
      const items = await storage.getReceiptItems(receipt.id);
      res.status(201).json({ ...receipt, items });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid receipt data", errors: error.errors });
      }
      console.error("Error creating receipt:", error);
      res.status(500).json({ message: "Failed to create receipt" });
    }
  });

  // Update receipt
  app.patch("/api/receipts/:id", async (req, res) => {
    try {
      const updates = req.body;
      const receipt = await storage.updateReceipt(req.params.id, updates);
      
      if (!receipt) {
        return res.status(404).json({ message: "Receipt not found" });
      }
      
      const items = await storage.getReceiptItems(receipt.id);
      res.json({ ...receipt, items });
    } catch (error) {
      console.error("Error updating receipt:", error);
      res.status(500).json({ message: "Failed to update receipt" });
    }
  });

  // Delete receipt
  app.delete("/api/receipts/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteReceipt(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Receipt not found" });
      }
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting receipt:", error);
      res.status(500).json({ message: "Failed to delete receipt" });
    }
  });

  // Get categories
  app.get("/api/categories", async (req, res) => {
    try {
      const categories = await storage.getCategories();
      res.json(categories);
    } catch (error) {
      console.error("Error fetching categories:", error);
      res.status(500).json({ message: "Failed to fetch categories" });
    }
  });

  // Get category spending
  app.get("/api/analytics/category-spending", async (req, res) => {
    try {
      const month = req.query.month as string;
      const categorySpending = await storage.getCategorySpending(month);
      res.json(categorySpending);
    } catch (error) {
      console.error("Error fetching category spending:", error);
      res.status(500).json({ message: "Failed to fetch category spending" });
    }
  });

  // Get spending trends
  app.get("/api/analytics/spending-trends", async (req, res) => {
    try {
      const trends = await storage.getSpendingTrends();
      res.json(trends);
    } catch (error) {
      console.error("Error fetching spending trends:", error);
      res.status(500).json({ message: "Failed to fetch spending trends" });
    }
  });

  // Get monthly total
  app.get("/api/analytics/monthly-total", async (req, res) => {
    try {
      const month = req.query.month as string || new Date().toISOString().slice(0, 7);
      const total = await storage.getMonthlyTotal(month);
      res.json({ total });
    } catch (error) {
      console.error("Error fetching monthly total:", error);
      res.status(500).json({ message: "Failed to fetch monthly total" });
    }
  });

  // Budget operations
  app.get("/api/budget/:month", async (req, res) => {
    try {
      const budget = await storage.getBudget(req.params.month);
      if (!budget) {
        return res.status(404).json({ message: "Budget not found" });
      }
      res.json(budget);
    } catch (error) {
      console.error("Error fetching budget:", error);
      res.status(500).json({ message: "Failed to fetch budget" });
    }
  });

  app.post("/api/budget", async (req, res) => {
    try {
      const budgetData = insertBudgetSchema.parse(req.body);
      const budget = await storage.createBudget(budgetData);
      res.status(201).json(budget);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid budget data", errors: error.errors });
      }
      console.error("Error creating budget:", error);
      res.status(500).json({ message: "Failed to create budget" });
    }
  });

  app.patch("/api/budget/:id", async (req, res) => {
    try {
      const updates = req.body;
      const budget = await storage.updateBudget(req.params.id, updates);
      
      if (!budget) {
        return res.status(404).json({ message: "Budget not found" });
      }
      
      res.json(budget);
    } catch (error) {
      console.error("Error updating budget:", error);
      res.status(500).json({ message: "Failed to update budget" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
