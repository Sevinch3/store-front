import React, { useState } from 'react';
import './Sales.css';
import DataTable from '../../components/DataTable/DataTable';
import StatCard from '../../components/StatCard/StatCard';

const mockSales = [
  { id: 'ORD-001', date: '2023-10-24 14:23', customer: 'John Doe', items: 3, total: '$145.00', status: 'Completed' },
  { id: 'ORD-002', date: '2023-10-24 15:10', customer: 'Walk-in', items: 1, total: '$25.00', status: 'Completed' },
  { id: 'ORD-003', date: '2023-10-24 16:45', customer: 'Jane Smith', items: 2, total: '$185.00', status: 'Pending' },
  { id: 'ORD-004', date: '2023-10-25 09:12', customer: 'Walk-in', items: 5, total: '$320.00', status: 'Completed' },
  { id: 'ORD-005', date: '2023-10-25 11:30', customer: 'Mike Johnson', items: 1, total: '$55.00', status: 'Refunded' },
];

const columns = [
  { key: 'id', label: 'Order ID' },
  { key: 'date', label: 'Date' },
  { key: 'customer', label: 'Customer' },
  { key: 'items', label: 'Items' },
  { key: 'total', label: 'Total' },
  { key: 'status', label: 'Status' },
];

const Sales = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSales = mockSales.filter(s => 
    s.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.customer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="sales-container">
      <div className="page-header">
        <div>
          <h1>Sales History</h1>
          <p>Track your orders and revenue.</p>
        </div>
        <button className="neon-button primary export-btn">
          Export CSV
        </button>
      </div>

      <div className="stats-grid mb-24">
        <StatCard title="Today's Sales" value="$420.00" icon="revenue" trend="+12.5%" />
        <StatCard title="Orders" value="12" icon="sales" trend="+2" />
        <StatCard title="Average Order" value="$65.00" icon="activity" trend="-5%" />
      </div>

      <div className="glass-panel content-panel">
        <div className="toolbar">
          <input 
            type="text" 
            placeholder="Search orders..." 
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <div className="filters">
            <select className="filter-select">
              <option value="">All Statuses</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
              <option value="refunded">Refunded</option>
            </select>
            <input type="date" className="filter-select date-input" />
          </div>
        </div>

        <DataTable columns={columns} data={filteredSales} />
      </div>
    </div>
  );
};

export default Sales;
