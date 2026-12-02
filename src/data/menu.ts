export interface ModifierOption {
  id: string;
  name: string;
  priceDelta: number;
}

export interface ModifierGroup {
  id: string;
  name: string;
  required?: boolean;
  options: ModifierOption[];
}

export interface MenuItem {
  id: string;
  dbId?: string;
  categoryId: string;
  name: string;
  description?: string;
  price: number;
  image: string;
  badge?: string;
  modifiers?: ModifierGroup[];
}

export interface Category {
  id: string;
  name: string;
  image: string;
  accentColor: string;
}

export const RESTAURANT_INFO = {
  name: "AL-BAHR SEAFOOD & GRILL",
  tagline: "Fresh from the Indian Ocean to your table",
  welcomeHeadline: "Welcome to the best Seafood Restaurant",
  hours: "Daily: 7:00 AM – 11:30 PM",
  location: "Lido Beach Road, Mogadishu",
  currency: "USD",
  bannerImages: [
    "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=80",
  ],
};

export const CATEGORIES: Category[] = [
  {
    id: "special-seafood",
    name: "SPECIAL SEAFOOD",
    image: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=400&q=80",
    accentColor: "#FFF3E0",
  },
  {
    id: "seafood-platter",
    name: "SEAFOOD PLATTER",
    image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=400&q=80",
    accentColor: "#FFE8CC",
  },
  {
    id: "breakfast",
    name: "BREAKFAST",
    image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=400&q=80",
    accentColor: "#FFF8E1",
  },
  {
    id: "special-suqaar",
    name: "SPECIAL SUQAAR",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=400&q=80",
    accentColor: "#FCE4EC",
  },
  {
    id: "steak-chicken",
    name: "STEAK & CHICKEN",
    image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=400&q=80",
    accentColor: "#F3E5F5",
  },
  {
    id: "pasta",
    name: "PASTA",
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=400&q=80",
    accentColor: "#E8F5E9",
  },
  {
    id: "pizza",
    name: "PIZZA",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=400&q=80",
    accentColor: "#FFF3E0",
  },
  {
    id: "burgers",
    name: "BURGERS",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80",
    accentColor: "#E3F2FD",
  },
  {
    id: "juice-beverage",
    name: "FRESH JUICES",
    image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=400&q=80",
    accentColor: "#E0F7FA",
  },
  {
    id: "coffee-tea",
    name: "COFFEE & TEA",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=400&q=80",
    accentColor: "#EFEBE9",
  },
  {
    id: "desserts",
    name: "DESSERTS",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=400&q=80",
    accentColor: "#FCE4EC",
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // SPECIAL SEAFOOD
  {
    id: "baby-lobster",
    categoryId: "special-seafood",
    name: "Baby Lobster",
    description: "Garlic butter pan-fried baby lobster served with lemon herb rice",
    price: 15.79,
    badge: "Chef's Choice",
    image: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=500&q=80",
    modifiers: [
      {
        id: "side",
        name: "Choose Side",
        options: [
          { id: "rice", name: "Spiced Basmati Rice", priceDelta: 0 },
          { id: "fries", name: "Crispy Fries", priceDelta: 0 },
          { id: "mashed", name: "Garlic Mashed Potato", priceDelta: 1.5 },
        ],
      },
    ],
  },
  {
    id: "grilled-king-fish",
    categoryId: "special-seafood",
    name: "Grilled King Fish (Jeed)",
    description: "Char-grilled fresh king fish fillet with Somali spice rub & tamarind sauce",
    price: 14.5,
    badge: "Popular",
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: "garlic-butter-prawns",
    categoryId: "special-seafood",
    name: "Garlic Butter King Prawns",
    description: "Jumbo prawns sautéed in roasted garlic, parsley, and citrus butter",
    price: 16.0,
    image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: "crispy-calamari",
    categoryId: "special-seafood",
    name: "Crispy Calamari Rings",
    description: "Lightly battered squid rings served with house tartar & sweet chili dip",
    price: 9.5,
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=500&q=80",
  },

  // SEAFOOD PLATTER
  {
    id: "royal-ocean-platter",
    categoryId: "seafood-platter",
    name: "Royal Ocean Platter (For 2)",
    description: "Grilled lobster tail, king prawns, calamari, grilled fish fillet & 2 sides",
    price: 34.0,
    badge: "Best Seller",
    image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: "family-seafood-feast",
    categoryId: "seafood-platter",
    name: "Family Seafood Feast (For 4)",
    description: "Full grilled red snapper, prawns, calamari, crab, rice & grilled veggies",
    price: 62.0,
    image: "https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?auto=format&fit=crop&w=500&q=80",
  },

  // BREAKFAST
  {
    id: "malawax-honey-combo",
    categoryId: "breakfast",
    name: "Malawax & Honey Combo",
    description: "3 freshly made cardamom malawax crepes with wild honey, ghee & Somali tea",
    price: 6.5,
    badge: "Morning Favorite",
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: "english-breakfast",
    categoryId: "breakfast",
    name: "Al-Bahr Signature Breakfast",
    description: "Two farm eggs, beef sausage, grilled tomato, toast, baked beans & hash brown",
    price: 8.75,
    image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=500&q=80",
  },

  // SPECIAL SUQAAR
  {
    id: "beef-suqaar-plate",
    categoryId: "special-suqaar",
    name: "Tender Beef Suqaar",
    description: "Diced tenderloin stir-fried with onions, bell peppers, cumin & coriander",
    price: 11.5,
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: "chicken-suqaar-malawax",
    categoryId: "special-suqaar",
    name: "Chicken Suqaar + Malawax",
    description: "Spiced chicken breast cubes served with two warm malawax crepes",
    price: 10.5,
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=500&q=80",
  },

  // STEAK & CHICKEN
  {
    id: "ribeye-steak",
    categoryId: "steak-chicken",
    name: "Grilled Ribeye Steak",
    description: "300g prime beef ribeye grilled to order with peppercorn sauce",
    price: 19.5,
    image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: "herb-chicken-breast",
    categoryId: "steak-chicken",
    name: "Herb Grilled Chicken",
    description: "Marinated chicken breast with sautéed vegetables and creamy mushroom sauce",
    price: 12.0,
    image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=500&q=80",
  },

  // PASTA
  {
    id: "seafood-alfredo",
    categoryId: "pasta",
    name: "Seafood Fettuccine Alfredo",
    description: "Creamy parmesan sauce tossed with prawns, calamari & fresh parsley",
    price: 13.5,
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: "chicken-pesto-penne",
    categoryId: "pasta",
    name: "Chicken Pesto Penne",
    description: "Basil pesto, grilled chicken strips, sun-dried tomatoes & parmesan",
    price: 11.0,
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=500&q=80",
  },

  // PIZZA
  {
    id: "pizza-margarita",
    categoryId: "pizza",
    name: "Pizza Margarita",
    description: "San Marzano tomato sauce, fresh mozzarella, basil & extra virgin olive oil",
    price: 10.5,
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=500&q=80",
    modifiers: [
      {
        id: "size",
        name: "Pizza Size",
        required: true,
        options: [
          { id: "small", name: "Small", priceDelta: 0 },
          { id: "medium", name: "Medium", priceDelta: 1.5 },
          { id: "large", name: "Large", priceDelta: 3.0 },
        ],
      },
    ],
  },
  {
    id: "seafood-supreme-pizza",
    categoryId: "pizza",
    name: "Seafood Supreme Pizza",
    description: "Prawns, calamari, tuna, red onions, mozzarella & oregano",
    price: 13.5,
    badge: "House Special",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=500&q=80",
    modifiers: [
      {
        id: "size",
        name: "Pizza Size",
        required: true,
        options: [
          { id: "small", name: "Small", priceDelta: 0 },
          { id: "medium", name: "Medium", priceDelta: 2.0 },
          { id: "large", name: "Large", priceDelta: 4.0 },
        ],
      },
    ],
  },

  // BURGERS
  {
    id: "classic-smash-burger",
    categoryId: "burgers",
    name: "Double Smash Beef Burger",
    description: "Two smashed beef patties, cheddar cheese, caramelized onions & fries",
    price: 9.75,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: "crispy-fish-burger",
    categoryId: "burgers",
    name: "Crispy Fish Fillet Burger",
    description: "Golden fried fish fillet, slaw, pickles & house tartar sauce",
    price: 9.0,
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=500&q=80",
  },

  // FRESH JUICES
  {
    id: "fresh-mango-juice",
    categoryId: "juice-beverage",
    name: "Fresh Mango Juice",
    description: "100% fresh pressed local mango, chilled with zero added sugar",
    price: 3.5,
    image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: "passion-mint-mojito",
    categoryId: "juice-beverage",
    name: "Passion Fruit Mint Mojito",
    description: "Sparkling lime, fresh mint leaves & crushed passion fruit",
    price: 4.25,
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=500&q=80",
  },

  // COFFEE & TEA
  {
    id: "somali-spiced-tea",
    categoryId: "coffee-tea",
    name: "Shaah Xawaash (Spiced Tea)",
    description: "Traditional black tea brewed with cardamom, cinnamon & cloves",
    price: 2.0,
    image: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: "iced-caramel-latte",
    categoryId: "coffee-tea",
    name: "Iced Caramel Latte",
    description: "Double espresso over cold milk, ice & caramel drizzle",
    price: 4.5,
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=500&q=80",
  },

  // DESSERTS
  {
    id: "chocolate-lava-cake",
    categoryId: "desserts",
    name: "Warm Chocolate Lava Cake",
    description: "Molten dark chocolate cake served with vanilla bean ice cream",
    price: 6.5,
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: "mango-cheesecake",
    categoryId: "desserts",
    name: "Tropical Mango Cheesecake",
    description: "Creamy baked cheesecake topped with fresh mango coulis",
    price: 6.0,
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=500&q=80",
  },
];
