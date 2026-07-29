import React, { useState } from 'react';
import './Discounts.css';
import DataTable from '../../components/DataTable/DataTable';

const Discounts = () => {
    const [discounts] = useState([
        { id: 1, code: 'SUMMER24', type: 'Percentage', value: '20%', status: 'Active', usage: 45 },
        { id: 2, code: 'WELCOME10', type: 'Percentage', value: '10%', status: 'Active', usage: 120 },
        { id: 3, code: 'FLAT50', type: 'Fixed', value: '$50', status: 'Expired', usage: 10 },
    ]);

    const columns = [
        { key: 'code', label: 'Code' },
        { key: 'type', label: 'Type' },
        { key: 'value', label: 'Value' },
        { key: 'usage', label: 'Usage Count' },
        { key: 'status', label: 'Status' }
    ];

    const dataWithStatus = discounts.map(d => ({
        ...d,
        status: <span className={`badge badge-${d.status.toLowerCase()}`}>{d.status}</span>
    }));

    return (
        <div className="page-container discounts-page">
            <header className="page-header">
                <h1>Discounts & Promotions</h1>
                <button className="btn-primary">Create Discount</button>
            </header>
            <div className="glass-panel table-container">
                <DataTable columns={columns} data={dataWithStatus} />
            </div>
        </div>
    );
};

export default Discounts;
