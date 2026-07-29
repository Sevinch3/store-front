import React, { useState } from 'react';
import './Purchases.css';
import DataTable from '../../components/DataTable/DataTable';
import Modal from '../../components/Modal/Modal';
import Badge from '../../components/Badge/Badge';

const Purchases = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [purchases, setPurchases] = useState([
    { id: 'PO-1001', supplier: 'Global Fabrics', date: '2026-07-20', total: 1250.00, status: 'Received' },
    { id: 'PO-1002', supplier: 'TrendSetter Supply', date: '2026-07-23', total: 430.00, status: 'In Transit' },
  ]);

  const columns = [
    { key: 'id', label: 'Order ID' },
    { key: 'supplier', label: 'Supplier' },
    { key: 'date', label: 'Order Date' },
    { key: 'total', label: 'Total Cost', render: (val) => <span className="neon-text cyan">${val.toFixed(2)}</span> },
    { key: 'status', label: 'Status', render: (val) => <Badge type={val === 'Received' ? 'success' : 'warning'}>{val}</Badge> }
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Purchase Orders</h1>
        <button className="btn-primary" onClick={() => setIsModalOpen(true)}>Create Purchase</button>
      </div>
      <div className="stats-grid">
        <div className="stat-card glass-panel">
          <h3>Total Purchases (Month)</h3>
          <p className="neon-text cyan">$4,250.00</p>
        </div>
        <div className="stat-card glass-panel">
          <h3>Pending Deliveries</h3>
          <p className="neon-text warning">3</p>
        </div>
      </div>
      <div className="table-wrapper glass-panel">
        <DataTable columns={columns} data={purchases} />
      </div>
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="New Purchase Order">
        <form className="crud-form">
          <div className="form-group">
            <label>Supplier</label>
            <select>
              <option>Global Fabrics</option>
              <option>TrendSetter Supply</option>
            </select>
          </div>
          <div className="form-group">
            <label>Expected Date</label>
            <input type="date" />
          </div>
          <div className="form-group">
            <label>Total Amount</label>
            <input type="number" placeholder="0.00" />
          </div>
          <button type="button" className="btn-primary w-100" onClick={() => setIsModalOpen(false)}>Create Order</button>
        </form>
      </Modal>
    </div>
  );
};

export default Purchases;
