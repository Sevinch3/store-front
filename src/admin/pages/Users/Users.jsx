import React, { useState } from 'react';
import './Users.css';
import DataTable from '../../components/DataTable/DataTable';

const Users = () => {
    const [users] = useState([
        { id: 1, name: 'Alex Johnson', email: 'alex@example.com', role: 'Admin', status: 'Active' },
        { id: 2, name: 'Maria Garcia', email: 'maria@example.com', role: 'Manager', status: 'Active' },
        { id: 3, name: 'James Smith', email: 'james@example.com', role: 'Staff', status: 'Inactive' },
    ]);

    const columns = [
        { key: 'name', label: 'Name' },
        { key: 'email', label: 'Email' },
        { key: 'role', label: 'Role' },
        { key: 'status', label: 'Status' }
    ];

    const dataWithBadges = users.map(user => ({
        ...user,
        role: <span className="badge badge-role">{user.role}</span>,
        status: <span className={`badge badge-${user.status.toLowerCase()}`}>{user.status}</span>
    }));

    return (
        <div className="page-container users-page">
            <header className="page-header">
                <h1>User Management</h1>
                <button className="btn-primary">Add User</button>
            </header>
            <div className="glass-panel table-container">
                <DataTable columns={columns} data={dataWithBadges} />
            </div>
        </div>
    );
};

export default Users;
