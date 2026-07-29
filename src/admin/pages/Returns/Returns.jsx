import React, { useState } from 'react';
import './Returns.css';
import DataTable from '../../components/DataTable/DataTable';
import Modal from '../../components/Modal/Modal';
import Badge from '../../components/Badge/Badge';

const Returns = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [returns, setReturns] = useState([
    { id: 'RTN-501', product: 'Cotton T-Shirt', customer: 'Alice Johnson', reason: 'Defective', date: '2026-07-21', status: 'Refunded' },
    { id: 'RTN-502', product: 'Denim Jeans', customer: 'Mark Smith', reason: 'Wrong Size', date: '2026-07-24', status: 'Pending' },
  ]);

  const columns = [
    { key: 'id', label: 'Return ID' },
    { key: 'product', label: 'Product' },
    { key: 'customer', label: 'Customer' },
    { key: 'reason', label: 'Reason' },
    { key: 'date', label: 'Date' },
    { key: 'status', label: 'Status', render: (val) => <Badge type={val === 'Refunded' ? 'success' : 'warning'}>{val}</Badge> }
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Customer Returns</h1>
        <button className="btn-primary" onClick={() => setIsModalOpen(true)}>Log Return</button>
      </div>
      <div className="stats-grid">
        <div className="stat-card glass-panel">
          <h3>Total Returns</h3>
          <p className="neon-text pink">24</p>
        </div>
        <div className="stat-card glass-panel">
          <h3>Pending Action</h3>
          <p className="neon-text warning">5</p>
        </div>
      </div>
      <div className="table-wrapper glass-panel">
        <DataTable columns={columns} data={returns} />
      </div>
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Log New Return">
        <form className="crud-form">
          <div className="form-group">
            <label>Product Name</label>
            <input type="text" placeholder="Product..." />
          </div>
          <div className="form-group">
            <label>Customer Name</label>
            <input type="text" placeholder="Customer..." />
          </div>
          <div className="form-group">
            <label>Reason</label>
            <select>
              <option>Defective</option>
              <option>Wrong Size</option>
              <option>Changed Mind</option>
            </select>
          </div>
          <button type="button" className="btn-primary w-100" onClick={() => setIsModalOpen(false)}>Save Return</button>
        </form>
      </Modal>
    </div>
  );
};

export default Returns;
