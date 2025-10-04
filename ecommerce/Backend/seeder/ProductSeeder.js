require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/productModel');
const connectDB = require('../config/db');

const products = [
  {
    name: "Samsung Galaxy S23",
    description: "Latest Samsung smartphone with advanced camera features and powerful performance",
    price: 899.99,
    originalPrice: 999.99,
    category: "Electronics",
    subcategory: "Smartphones",
    brand: "Samsung",
    images: [
      { url: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400", alt: "Samsung Galaxy S23" }
    ],
    stock: 50,
    sku: "SAM-GS23-001",
    rating: { average: 4.5, count: 128 },
    features: ["5G Connectivity", "128GB Storage", "Triple Camera", "Fast Charging"],
    specifications: {
      "Screen Size": "6.1 inches",
      "RAM": "8GB",
      "Storage": "128GB",
      "Battery": "3900mAh"
    },
    tags: ["smartphone", "samsung", "5g", "android"],
    isFeatured: true
  },
  {
    name: "Nike Air Max",
    description: "Comfortable running shoes with advanced air cushioning technology",
    price: 129.99,
    originalPrice: 159.99,
    category: "Fashion",
    subcategory: "Shoes",
    brand: "Nike",
    images: [
      { url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400", alt: "Nike Air Max" }
    ],
    stock: 100,
    sku: "NIKE-AM-001",
    rating: { average: 4.3, count: 89 },
    features: ["Air Cushioning", "Breathable Material", "Durable Sole"],
    tags: ["shoes", "nike", "running", "sports"],
    isFeatured: true
  },
  {
    name: "MacBook Pro 16-inch",
    description: "Powerful laptop for professionals and creatives with M2 Pro chip",
    price: 2399.99,
    originalPrice: 2599.99,
    category: "Electronics",
    subcategory: "Laptops",
    brand: "Apple",
    images: [
      { url: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400", alt: "MacBook Pro" }
    ],
    stock: 25,
    sku: "APPLE-MBP16-001",
    rating: { average: 4.8, count: 256 },
    features: ["M2 Pro Chip", "16GB RAM", "1TB SSD", "Retina Display"],
    specifications: {
      "Processor": "Apple M2 Pro",
      "RAM": "16GB",
      "Storage": "1TB SSD",
      "Display": "16.2-inch Liquid Retina XDR"
    },
    tags: ["laptop", "apple", "macbook", "professional"],
    isFeatured: true
  }
];

const seedProducts = async () => {
  try {
    await connectDB();
    
    // Clear existing products
    await Product.deleteMany({});
    console.log('Existing products cleared');
    
    // Insert new products
    await Product.insertMany(products);
    console.log('Products seeded successfully');
    
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedProducts();