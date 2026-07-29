import React, { useState } from 'react';
import './AuditLogs.css';
import DataTable from '../../components/DataTable/DataTable';

const AuditLogs = () => {
    const [logs] = useState([
        { id: 1, action: 'User Login', user: 'alex@example.com', ip: '192.168.1.1', timestamp: '2023-10-24 10:00:00' },
        { id: 2, action: 'Update Product', user: 'maria@example.com', ip: '192.168.1.5', timestamp: '2023-10-24 10:15:30' },
        { id: 3, action: 'Delete Discount', user: 'alex@example.com', ip: '192.168.1.1', timestamp: '2023-10-24 11:20:00' },
        { id: 4, action: 'System Config Change', user: 'system@auto.com', ip: 'localhost', timestamp: '2023-10-24 12:00:00' },
    ]);

    const columns = [
        { key: 'action', label: 'Action' },
        { key: 'user', label: 'User' },
        { key: 'ip', label: 'IP Address' },
        { key: 'timestamp', label: 'Timestamp' }
    ];

    const coloredLogs = logs.map(log => ({
        ...log,
        action: <span className="log-action">{log.action}</span>,
        user: <span className="log-user">{log.user}</span>
    }));

    return (
        <div className="page-container audit-logs-page">
            <header className="page-header">
                <h1>System Audit Logs</h1>
            </header>
            <div className="glass-panel table-container">
                <DataTable columns={columns} data={coloredLogs} />
            </div>
        </div>
    );
};

export default AuditLogs;
