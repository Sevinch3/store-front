import React, { useState } from 'react';
import './Products.css';
import DataTable from '../../components/DataTable/DataTable';

const mockProducts = [
  { id: 1, name: 'Neon T-Shirt', category: 'Clothing', price: '$25.00', stock: 45, status: 'Active' },
  { id: 2, name: 'Cyberpunk Jacket', category: 'Clothing', price: '$120.00', stock: 12, status: 'Active' },
  { id: 3, name: 'LED Sneakers', category: 'Shoes', price: '$85.00', stock: 8, status: 'Low Stock' },
  { id: 4, name: 'Holo Backpack', category: 'Accessories', price: '$65.00', stock: 0, status: 'Out of Stock' },
  { id: 5, name: 'Gamer Hoodie', category: 'Clothing', price: '$55.00', stock: 30, status: 'Active' },
];

const columns = [
  { key: 'name', label: 'Product Name' },
  { key: 'category', label: 'Category' },
  { key: 'price', label: 'Price' },
  { key: 'stock', label: 'Stock' },
  { key: 'status', label: 'Status' },
];

const Products = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = mockProducts.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="products-container">
      <div className="page-header">
        <div>
          <h1>Products</h1>
          <p>Manage your inventory and product listings.</p>
        </div>
        <button className="neon-button primary">
          + Add Product
        </button>
      </div>

      <div className="glass-panel content-panel">
        <div className="toolbar">
          <input 
            type="text" 
            placeholder="Search products..." 
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <div className="filters">
            <select className="filter-select">
              <option value="">All Categories</option>
              <option value="clothing">Clothing</option>
              <option value="shoes">Shoes</option>
              <option value="accessories">Accessories</option>
            </select>
          </div>
        </div>

        <DataTable columns={columns} data={filteredProducts} />
      </div>
    </div>
  );
};

export default Products;
