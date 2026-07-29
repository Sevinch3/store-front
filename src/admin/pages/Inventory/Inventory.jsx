import React, { useState } from 'react';
import './Inventory.css';
import DataTable from '../../components/DataTable/DataTable';
import Modal from '../../components/Modal/Modal';
import Badge from '../../components/Badge/Badge';

const Inventory = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [products, setProducts] = useState([
    { id: 'PRD-001', name: 'Cotton T-Shirt', category: 'Clothing', stock: 120, price: 25.00, status: 'In Stock' },
    { id: 'PRD-002', name: 'Denim Jeans', category: 'Clothing', stock: 15, price: 65.00, status: 'Low Stock' },
    { id: 'PRD-003', name: 'Sneakers', category: 'Footwear', stock: 0, price: 110.00, status: 'Out of Stock' },
  ]);

  const columns = [
    { key: 'id', label: 'SKU' },
    { key: 'name', label: 'Product Name' },
    { key: 'category', label: 'Category' },
    { key: 'stock', label: 'Stock', render: (val) => <span className={`neon-text ${val > 20 ? 'cyan' : val > 0 ? 'warning' : 'pink'}`}>{val} units</span> },
    { key: 'price', label: 'Price', render: (val) => `$${val.toFixed(2)}` },
    { key: 'status', label: 'Status', render: (val) => <Badge type={val === 'In Stock' ? 'success' : val === 'Low Stock' ? 'warning' : 'danger'}>{val}</Badge> }
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Inventory Management</h1>
        <button className="btn-primary" onClick={() => setIsModalOpen(true)}>Add Product</button>
      </div>
      <div className="stats-grid">
        <div className="stat-card glass-panel">
          <h3>Total Products</h3>
          <p className="neon-text cyan">350</p>
        </div>
        <div className="stat-card glass-panel">
          <h3>Low Stock Items</h3>
          <p className="neon-text warning">15</p>
        </div>
        <div className="stat-card glass-panel">
          <h3>Out of Stock</h3>
          <p className="neon-text pink">3</p>
        </div>
      </div>
      <div className="table-wrapper glass-panel">
        <DataTable columns={columns} data={products} />
      </div>
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New Product">
        <form className="crud-form">
          <div className="form-group">
            <label>Product Name</label>
            <input type="text" placeholder="Product name..." />
          </div>
          <div className="form-group">
            <label>Category</label>
            <select>
              <option>Clothing</option>
              <option>Footwear</option>
              <option>Accessories</option>
            </select>
          </div>
          <div className="form-group">
            <label>Stock Quantity</label>
            <input type="number" placeholder="0" />
          </div>
          <div className="form-group">
            <label>Price ($)</label>
            <input type="number" placeholder="0.00" />
          </div>
          <button type="button" className="btn-primary w-100" onClick={() => setIsModalOpen(false)}>Save Product</button>
        </form>
      </Modal>
    </div>
  );
};

export default Inventory;
