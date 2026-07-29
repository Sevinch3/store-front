import React, { useState } from 'react';
import './Finance.css';
import DataTable from '../../components/DataTable/DataTable';
import Modal from '../../components/Modal/Modal';
import Badge from '../../components/Badge/Badge';

const Finance = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [transactions, setTransactions] = useState([
    { id: 1, date: '2026-07-24', description: 'Sale - T-Shirt', type: 'Income', amount: 25.00, status: 'Completed' },
    { id: 2, date: '2026-07-23', description: 'Supplier Payment', type: 'Expense', amount: 150.00, status: 'Completed' },
  ]);

  const columns = [
    { key: 'date', label: 'Date' },
    { key: 'description', label: 'Description' },
    { key: 'type', label: 'Type', render: (val) => <Badge type={val === 'Income' ? 'success' : 'danger'}>{val}</Badge> },
    { key: 'amount', label: 'Amount', render: (val) => `$${val.toFixed(2)}` },
    { key: 'status', label: 'Status', render: (val) => <Badge type="primary">{val}</Badge> }
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Finance Overview</h1>
        <button className="btn-primary" onClick={() => setIsModalOpen(true)}>Add Transaction</button>
      </div>
      <div className="stats-grid">
        <div className="stat-card glass-panel">
          <h3>Total Revenue</h3>
          <p className="neon-text cyan">$12,450.00</p>
        </div>
        <div className="stat-card glass-panel">
          <h3>Total Expenses</h3>
          <p className="neon-text pink">$4,230.00</p>
        </div>
        <div className="stat-card glass-panel">
          <h3>Net Profit</h3>
          <p className="neon-text violet">$8,220.00</p>
        </div>
      </div>
      <div className="table-wrapper glass-panel">
        <DataTable columns={columns} data={transactions} />
      </div>
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="New Transaction">
        <form className="crud-form">
          <div className="form-group">
            <label>Description</label>
            <input type="text" placeholder="e.g. Sale..." />
          </div>
          <div className="form-group">
            <label>Type</label>
            <select>
              <option>Income</option>
              <option>Expense</option>
            </select>
          </div>
          <div className="form-group">
            <label>Amount</label>
            <input type="number" placeholder="0.00" />
          </div>
          <button type="button" className="btn-primary w-100" onClick={() => setIsModalOpen(false)}>Save</button>
        </form>
      </Modal>
    </div>
  );
};

export default Finance;
