import React, { useState } from 'react';
import './Debtors.css';
import DataTable from '../../components/DataTable/DataTable';
import Modal from '../../components/Modal/Modal';
import Badge from '../../components/Badge/Badge';

const Debtors = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [debtors, setDebtors] = useState([
    { id: 1, name: 'John Doe', phone: '+1 234 567 890', amountOwed: 450.00, lastPayment: '2026-07-20', status: 'Active' },
    { id: 2, name: 'Jane Smith', phone: '+1 987 654 321', amountOwed: 120.00, lastPayment: '2026-07-22', status: 'Pending' },
  ]);

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'phone', label: 'Phone' },
    { key: 'amountOwed', label: 'Amount Owed', render: (val) => <span className="neon-text pink">${val.toFixed(2)}</span> },
    { key: 'lastPayment', label: 'Last Payment' },
    { key: 'status', label: 'Status', render: (val) => <Badge type={val === 'Active' ? 'warning' : 'danger'}>{val}</Badge> }
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Debtors Management</h1>
        <button className="btn-primary" onClick={() => setIsModalOpen(true)}>Add Debtor</button>
      </div>
      <div className="stats-grid">
        <div className="stat-card glass-panel">
          <h3>Total Debt</h3>
          <p className="neon-text pink">$570.00</p>
        </div>
        <div className="stat-card glass-panel">
          <h3>Active Debtors</h3>
          <p className="neon-text cyan">2</p>
        </div>
      </div>
      <div className="table-wrapper glass-panel">
        <DataTable columns={columns} data={debtors} />
      </div>
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="New Debtor">
        <form className="crud-form">
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" placeholder="John Doe" />
          </div>
          <div className="form-group">
            <label>Phone Number</label>
            <input type="text" placeholder="+1 234..." />
          </div>
          <div className="form-group">
            <label>Amount Owed</label>
            <input type="number" placeholder="0.00" />
          </div>
          <button type="button" className="btn-primary w-100" onClick={() => setIsModalOpen(false)}>Save Debtor</button>
        </form>
      </Modal>
    </div>
  );
};

export default Debtors;
