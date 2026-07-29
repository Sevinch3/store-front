import React, { useState } from 'react';
import './Notifications.css';

const Notifications = () => {
    const [notifications] = useState([
        { id: 1, title: 'Low Stock Alert', message: 'Product "Silk Dress" is running low on stock.', time: '2 hours ago', type: 'warning' },
        { id: 2, title: 'New Order', message: 'Order #10245 has been placed.', time: '5 hours ago', type: 'info' },
        { id: 3, title: 'System Update', message: 'System maintenance scheduled for midnight.', time: '1 day ago', type: 'system' },
    ]);

    return (
        <div className="page-container notifications-page">
            <header className="page-header">
                <h1>Notifications</h1>
                <button className="btn-outline">Mark All as Read</button>
            </header>
            <div className="notifications-list">
                {notifications.map(notif => (
                    <div key={notif.id} className={`glass-panel notification-card border-${notif.type}`}>
                        <div className="notif-content">
                            <h4>{notif.title}</h4>
                            <p>{notif.message}</p>
                            <span className="notif-time">{notif.time}</span>
                        </div>
                        <button className="btn-close">&times;</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Notifications;
