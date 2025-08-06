import { type Receipt, type InsertReceipt, type ReceiptItem, type InsertReceiptItem, type Category, type InsertCategory, type Budget, type InsertBudget, type ReceiptWithItems, type CategorySpending, type SpendingTrend } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Receipt operations
  createReceipt(receipt: InsertReceipt): Promise<Receipt>;
  getReceipt(id: string): Promise<Receipt | undefined>;
  getReceipts(): Promise<Receipt[]>;
  getReceiptsWithItems(): Promise<ReceiptWithItems[]>;
  updateReceipt(id: string, updates: Partial<Receipt>): Promise<Receipt | undefined>;
  deleteReceipt(id: string): Promise<boolean>;

  // Receipt item operations
  createReceiptItem(item: InsertReceiptItem): Promise<ReceiptItem>;
  getReceiptItems(receiptId: string): Promise<ReceiptItem[]>;
  updateReceiptItem(id: string, updates: Partial<ReceiptItem>): Promise<ReceiptItem | undefined>;
  deleteReceiptItem(id: string): Promise<boolean>;

  // Category operations
  createCategory(category: InsertCategory): Promise<Category>;
  getCategories(): Promise<Category[]>;
  getCategory(id: string): Promise<Category | undefined>;
  getCategoryByName(name: string): Promise<Category | undefined>;

  // Budget operations
  createBudget(budget: InsertBudget): Promise<Budget>;
  getBudget(month: string): Promise<Budget | undefined>;
  updateBudget(id: string, updates: Partial<Budget>): Promise<Budget | undefined>;

  // Analytics
  getCategorySpending(month?: string): Promise<CategorySpending[]>;
  getSpendingTrends(): Promise<SpendingTrend[]>;
  getMonthlyTotal(month: string): Promise<number>;
}

export class MemStorage implements IStorage {
  private receipts: Map<string, Receipt>;
  private receiptItems: Map<string, ReceiptItem>;
  private categories: Map<string, Category>;
  private budgets: Map<string, Budget>;

  constructor() {
    this.receipts = new Map();
    this.receiptItems = new Map();
    this.categories = new Map();
    this.budgets = new Map();
    this.initializeDefaultCategories();
  }

  private initializeDefaultCategories() {
    const defaultCategories: InsertCategory[] = [
      {
        name: "Produce",
        icon: "apple-alt",
        color: "hsl(142, 71%, 45%)",
        keywords: ["apple", "banana", "carrot", "lettuce", "tomato", "onion", "potato", "fruit", "vegetable", "organic", "fresh"]
      },
      {
        name: "Dairy",
        icon: "cheese",
        color: "hsl(207, 90%, 54%)",
        keywords: ["milk", "cheese", "yogurt", "butter", "cream", "dairy", "eggs"]
      },
      {
        name: "Meat & Seafood",
        icon: "drumstick-bite",
        color: "hsl(21, 90%, 48%)",
        keywords: ["chicken", "beef", "pork", "fish", "salmon", "shrimp", "meat", "seafood", "turkey"]
      },
      {
        name: "Bakery",
        icon: "bread-slice",
        color: "hsl(45, 93%, 47%)",
        keywords: ["bread", "cake", "pastry", "muffin", "bagel", "croissant", "bakery"]
      },
      {
        name: "Pantry",
        icon: "shopping-basket",
        color: "hsl(280, 100%, 70%)",
        keywords: ["rice", "pasta", "cereal", "oil", "sauce", "spice", "canned", "jar", "box"]
      },
      {
        name: "Beverages",
        icon: "coffee",
        color: "hsl(195, 100%, 50%)",
        keywords: ["water", "juice", "coffee", "tea", "soda", "drink", "beverage", "bottle"]
      },
      {
        name: "Frozen",
        icon: "snowflake",
        color: "hsl(180, 100%, 50%)",
        keywords: ["frozen", "ice", "freezer", "cold"]
      },
      {
        name: "Personal Care",
        icon: "heart",
        color: "hsl(340, 82%, 52%)",
        keywords: ["shampoo", "soap", "toothpaste", "deodorant", "lotion", "personal", "care", "hygiene"]
      },
      {
        name: "Household",
        icon: "home",
        color: "hsl(220, 13%, 69%)",
        keywords: ["cleaner", "detergent", "paper", "towel", "tissue", "household", "cleaning", "supplies"]
      },
      {
        name: "Other",
        icon: "package",
        color: "hsl(0, 0%, 50%)",
        keywords: []
      }
    ];

    defaultCategories.forEach(category => {
      this.createCategory(category);
    });
  }

  async createReceipt(insertReceipt: InsertReceipt): Promise<Receipt> {
    const id = randomUUID();
    const receipt: Receipt = { 
      ...insertReceipt, 
      id,
      status: insertReceipt.status || "processing",
      createdAt: new Date()
    };
    this.receipts.set(id, receipt);
    return receipt;
  }

  async getReceipt(id: string): Promise<Receipt | undefined> {
    return this.receipts.get(id);
  }

  async getReceipts(): Promise<Receipt[]> {
    return Array.from(this.receipts.values()).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async getReceiptsWithItems(): Promise<ReceiptWithItems[]> {
    const receipts = await this.getReceipts();
    const receiptsWithItems: ReceiptWithItems[] = [];
    
    for (const receipt of receipts) {
      const items = await this.getReceiptItems(receipt.id);
      receiptsWithItems.push({ ...receipt, items });
    }
    
    return receiptsWithItems;
  }

  async updateReceipt(id: string, updates: Partial<Receipt>): Promise<Receipt | undefined> {
    const receipt = this.receipts.get(id);
    if (!receipt) return undefined;
    
    const updatedReceipt = { ...receipt, ...updates };
    this.receipts.set(id, updatedReceipt);
    return updatedReceipt;
  }

  async deleteReceipt(id: string): Promise<boolean> {
    // Delete associated items first
    const items = await this.getReceiptItems(id);
    for (const item of items) {
      this.receiptItems.delete(item.id);
    }
    
    return this.receipts.delete(id);
  }

  async createReceiptItem(insertItem: InsertReceiptItem): Promise<ReceiptItem> {
    const id = randomUUID();
    const item: ReceiptItem = { 
      ...insertItem, 
      id,
      quantity: insertItem.quantity || 1
    };
    this.receiptItems.set(id, item);
    return item;
  }

  async getReceiptItems(receiptId: string): Promise<ReceiptItem[]> {
    return Array.from(this.receiptItems.values()).filter(item => item.receiptId === receiptId);
  }

  async updateReceiptItem(id: string, updates: Partial<ReceiptItem>): Promise<ReceiptItem | undefined> {
    const item = this.receiptItems.get(id);
    if (!item) return undefined;
    
    const updatedItem = { ...item, ...updates };
    this.receiptItems.set(id, updatedItem);
    return updatedItem;
  }

  async deleteReceiptItem(id: string): Promise<boolean> {
    return this.receiptItems.delete(id);
  }

  async createCategory(insertCategory: InsertCategory): Promise<Category> {
    const id = randomUUID();
    const category: Category = { ...insertCategory, id };
    this.categories.set(id, category);
    return category;
  }

  async getCategories(): Promise<Category[]> {
    return Array.from(this.categories.values());
  }

  async getCategory(id: string): Promise<Category | undefined> {
    return this.categories.get(id);
  }

  async getCategoryByName(name: string): Promise<Category | undefined> {
    return Array.from(this.categories.values()).find(cat => cat.name === name);
  }

  async createBudget(insertBudget: InsertBudget): Promise<Budget> {
    const id = randomUUID();
    const budget: Budget = { 
      ...insertBudget, 
      id,
      spent: insertBudget.spent || "0"
    };
    this.budgets.set(id, budget);
    return budget;
  }

  async getBudget(month: string): Promise<Budget | undefined> {
    return Array.from(this.budgets.values()).find(budget => budget.month === month);
  }

  async updateBudget(id: string, updates: Partial<Budget>): Promise<Budget | undefined> {
    const budget = this.budgets.get(id);
    if (!budget) return undefined;
    
    const updatedBudget = { ...budget, ...updates };
    this.budgets.set(id, updatedBudget);
    return updatedBudget;
  }

  async getCategorySpending(month?: string): Promise<CategorySpending[]> {
    const items = Array.from(this.receiptItems.values());
    const receipts = Array.from(this.receipts.values());
    const categories = Array.from(this.categories.values());

    // Filter by month if provided
    let filteredItems = items;
    if (month) {
      const filteredReceiptIds = receipts
        .filter(receipt => receipt.date.toISOString().slice(0, 7) === month)
        .map(receipt => receipt.id);
      filteredItems = items.filter(item => filteredReceiptIds.includes(item.receiptId));
    }

    const categoryTotals = new Map<string, { total: number; count: number }>();
    let grandTotal = 0;

    filteredItems.forEach(item => {
      const current = categoryTotals.get(item.category) || { total: 0, count: 0 };
      const itemTotal = parseFloat(item.price) * (item.quantity || 1);
      current.total += itemTotal;
      current.count += item.quantity || 1;
      categoryTotals.set(item.category, current);
      grandTotal += itemTotal;
    });

    const categorySpending: CategorySpending[] = [];
    
    for (const [categoryName, data] of categoryTotals) {
      const category = categories.find(cat => cat.name === categoryName);
      if (category) {
        categorySpending.push({
          categoryId: category.id,
          categoryName: category.name,
          icon: category.icon,
          color: category.color,
          totalSpent: data.total.toFixed(2),
          itemCount: data.count,
          percentage: grandTotal > 0 ? Math.round((data.total / grandTotal) * 100) : 0
        });
      }
    }

    return categorySpending.sort((a, b) => parseFloat(b.totalSpent) - parseFloat(a.totalSpent));
  }

  async getSpendingTrends(): Promise<SpendingTrend[]> {
    const receipts = Array.from(this.receipts.values());
    const now = new Date();
    const trends: SpendingTrend[] = [];

    // Get last 4 weeks
    for (let i = 3; i >= 0; i--) {
      const weekStart = new Date(now.getTime() - (i * 7 + 6) * 24 * 60 * 60 * 1000);
      const weekEnd = new Date(now.getTime() - i * 7 * 24 * 60 * 60 * 1000);
      
      const weekReceipts = receipts.filter(receipt => 
        receipt.date >= weekStart && receipt.date <= weekEnd
      );
      
      const weekTotal = weekReceipts.reduce((sum, receipt) => 
        sum + parseFloat(receipt.total), 0
      );

      trends.push({
        period: `Week ${4 - i}`,
        amount: Math.round(weekTotal)
      });
    }

    return trends;
  }

  async getMonthlyTotal(month: string): Promise<number> {
    const receipts = Array.from(this.receipts.values());
    const monthReceipts = receipts.filter(receipt => 
      receipt.date.toISOString().slice(0, 7) === month
    );
    
    return monthReceipts.reduce((sum, receipt) => 
      sum + parseFloat(receipt.total), 0
    );
  }
}

export const storage = new MemStorage();
