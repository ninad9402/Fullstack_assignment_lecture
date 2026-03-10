// src/App.jsx
import React, { useState, useMemo } from 'react';
import FilterBar from './components/FilterBar';
import ProductCard from './components/ProductCard';
import { PackageX } from 'lucide-react';
import './App.css';

const productsData = [
  { id: 1, name: "Laptop", category: "Electronics", price: 60000 },
  { id: 2, name: "Headphones", category: "Electronics", price: 2000 },
  { id: 3, name: "T-shirt", category: "Clothing", price: 800 },
  { id: 4, name: "Shoes", category: "Clothing", price: 2500 },
  { id: 5, name: "Coffee Mug", category: "Home", price: 300 }
];

const categories = ["All", "Electronics", "Clothing", "Home"];

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts = useMemo(() => {
    return productsData.filter((product) => {
      // 1. Filter by Category
      const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
      // 2. Search by Name (case insensitive)
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="title">Product Explorer</h1>
        <p className="subtitle">Find what you're looking for, effortlessly.</p>
      </header>

      <main className="main-content">
        <FilterBar 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />

        <div className="products-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <div className="empty-state">
              <PackageX className="empty-icon" size={64} />
              <p>No products found</p>
              <span>Try adjusting your filters or search query.</span>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
