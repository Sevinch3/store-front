import React, { useState } from 'react';
import './Suppliers.css';
import DataTable from '../../components/DataTable/DataTable';
import Modal from '../../components/Modal/Modal';
import Badge from '../../components/Badge/Badge';

const Suppliers = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [suppliers, setSuppliers] = useState([
    { id: 'SUP-01', name: 'Global Fabrics', contact: 'alice@globalfabrics.com', phone: '+1 555 0101', status: 'Active' },
    { id: 'SUP-02', name: 'TrendSetter Supply', contact: 'bob@trendsetter.com', phone: '+1 555 0202', status: 'Inactive' },
  ]);

  const columns = [
    { key: 'name', label: 'Company Name' },
    { key: 'contact', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    { key: 'status', label: 'Status', render: (val) => <Badge type={val === 'Active' ? 'success' : 'danger'}>{val}</Badge> }
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Suppliers Directory</h1>
        <button className="btn-primary" onClick={() => setIsModalOpen(true)}>Add Supplier</button>
      </div>
      <div className="stats-grid">
        <div className="stat-card glass-panel">
          <h3>Total Suppliers</h3>
          <p className="neon-text violet">12</p>
        </div>
        <div className="stat-card glass-panel">
          <h3>Active Partners</h3>
          <p className="neon-text cyan">9</p>
        </div>
      </div>
      <div className="table-wrapper glass-panel">
        <DataTable columns={columns} data={suppliers} />
      </div>
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="New Supplier">
        <form className="crud-form">
          <div className="form-group">
            <label>Company Name</label>
            <input type="text" placeholder="Company..." />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="email@example.com" />
          </div>
          <div className="form-group">
            <label>Phone Number</label>
            <input type="text" placeholder="+1..." />
          </div>
          <button type="button" className="btn-primary w-100" onClick={() => setIsModalOpen(false)}>Save Supplier</button>
        </form>
      </Modal>
    </div>
  );
};

export default Suppliers;
