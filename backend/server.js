const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Load dummy data
const dataPath = path.join(__dirname, '../database/seed-data.json');
let products = [];
try {
  const data = fs.readFileSync(dataPath, 'utf-8');
  products = JSON.parse(data);
  console.log(`Loaded ${products.length} products from seed-data.json`);
} catch (err) {
  console.error('Error loading seed data:', err);
}

// Load ML recommendations
const mlPath = path.join(__dirname, '../database/ml-recommendations.json');
let mlRecommendations = {};
try {
  if (fs.existsSync(mlPath)) {
    const mlData = fs.readFileSync(mlPath, 'utf-8');
    mlRecommendations = JSON.parse(mlData);
    console.log(`Loaded ML recommendations mapping for ${Object.keys(mlRecommendations).length} products`);
  }
} catch (err) {
  console.error('Error loading ML recommendations:', err);
}

// Routes
// Analytics: Simulation for Demo Dashboard
app.get('/api/analytics', (req, res) => {
  res.json({
    totalVisitors: 8432,
    conversionRate: 4.8,
    totalSales: 16298.50,
    activeCarts: 142,
    topCategories: ["Electronics", "Home & Kitchen", "Accessories"],
    recentViews: [
      { id: "p2", name: "Apple MacBook Air M2", views: 1204 },
      { id: "p1", name: "Sony Noise-Canceling Headphones", views: 980 },
      { id: "p8", name: "Mechanical Gaming Keyboard", views: 750 }
    ]
  });
});

app.get('/api/products', (req, res) => {
  res.json(products);
});

// Trending: Rule-based (top rated)
app.get('/api/products/trending', (req, res) => {
  // Sort by rating descending and take top 6
  const trending = [...products]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 6);
  res.json(trending);
});

// Similar: ML-based (fallback to rule-based)
app.get('/api/products/:id/similar', (req, res) => {
  const sourceId = req.params.id;
  const sourceProduct = products.find(p => p.id === sourceId);
  if (!sourceProduct) {
    return res.status(404).json({ message: 'Product not found' });
  }

  // Check ML recommendations map
  if (mlRecommendations[sourceId] && mlRecommendations[sourceId].length > 0) {
    const similarProducts = mlRecommendations[sourceId]
      .map(recId => products.find(p => p.id === recId))
      .filter(p => Boolean(p)); // Safety check
      
    if (similarProducts.length > 0) {
      return res.json(similarProducts);
    }
  }

  // Fallback Rule-based: Find products in same category, exclude self
  const similar = products
    .filter(p => p.id !== sourceId && p.category === sourceProduct.category)
    .slice(0, 6); // limit to 6
    
  res.json(similar);
});

app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
