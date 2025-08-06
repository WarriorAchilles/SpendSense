interface Item {
  name: string;
  price: string;
  quantity: number;
}

interface CategorizedItem extends Item {
  category: string;
}

const categoryKeywords = {
  "Produce": ["apple", "banana", "carrot", "lettuce", "tomato", "onion", "potato", "fruit", "vegetable", "organic", "fresh", "avocado", "spinach", "broccoli", "cucumber", "pepper", "strawberry", "orange", "grapes"],
  "Dairy": ["milk", "cheese", "yogurt", "butter", "cream", "dairy", "eggs", "cottage", "mozzarella", "cheddar", "swiss", "provolone"],
  "Meat & Seafood": ["chicken", "beef", "pork", "fish", "salmon", "shrimp", "meat", "seafood", "turkey", "ground", "steak", "bacon", "ham", "tuna", "cod"],
  "Bakery": ["bread", "cake", "pastry", "muffin", "bagel", "croissant", "bakery", "donut", "roll", "baguette", "loaf", "pie"],
  "Pantry": ["rice", "pasta", "cereal", "oil", "sauce", "spice", "canned", "jar", "box", "beans", "lentils", "flour", "sugar", "salt", "pepper", "vinegar"],
  "Beverages": ["water", "juice", "coffee", "tea", "soda", "drink", "beverage", "bottle", "beer", "wine", "smoothie", "energy"],
  "Frozen": ["frozen", "ice", "freezer", "cold", "popsicle", "pizza"],
  "Personal Care": ["shampoo", "soap", "toothpaste", "deodorant", "lotion", "personal", "care", "hygiene", "conditioner", "moisturizer"],
  "Household": ["cleaner", "detergent", "paper", "towel", "tissue", "household", "cleaning", "supplies", "trash", "aluminum", "plastic"],
};

export function categorizeItems(items: Item[]): CategorizedItem[] {
  return items.map(item => {
    const category = categorizeItem(item.name);
    return {
      ...item,
      category
    };
  });
}

export function categorizeItem(itemName: string): string {
  const normalizedName = itemName.toLowerCase();
  
  // Check each category for keyword matches
  for (const [category, keywords] of Object.entries(categoryKeywords)) {
    for (const keyword of keywords) {
      if (normalizedName.includes(keyword)) {
        return category;
      }
    }
  }
  
  // Default category if no matches found
  return "Other";
}

export function getCategoryColor(categoryName: string): string {
  const colorMap: Record<string, string> = {
    "Produce": "hsl(142, 71%, 45%)",
    "Dairy": "hsl(207, 90%, 54%)",
    "Meat & Seafood": "hsl(21, 90%, 48%)",
    "Bakery": "hsl(45, 93%, 47%)",
    "Pantry": "hsl(280, 100%, 70%)",
    "Beverages": "hsl(195, 100%, 50%)",
    "Frozen": "hsl(180, 100%, 50%)",
    "Personal Care": "hsl(340, 82%, 52%)",
    "Household": "hsl(220, 13%, 69%)",
    "Other": "hsl(0, 0%, 50%)",
  };
  
  return colorMap[categoryName] || colorMap["Other"];
}

export function getCategoryIcon(categoryName: string): string {
  const iconMap: Record<string, string> = {
    "Produce": "apple-alt",
    "Dairy": "cheese",
    "Meat & Seafood": "drumstick-bite",
    "Bakery": "bread-slice",
    "Pantry": "shopping-basket",
    "Beverages": "coffee",
    "Frozen": "snowflake",
    "Personal Care": "heart",
    "Household": "home",
    "Other": "package",
  };
  
  return iconMap[categoryName] || iconMap["Other"];
}
