import React from 'react';
import './Reports.css';

const Reports = () => {
    return (
        <div className="page-container reports-page">
            <header className="page-header">
                <h1>Sales & Revenue Reports</h1>
                <button className="btn-primary">Export CSV</button>
            </header>
            <div className="reports-grid">
                <div className="glass-panel metric-card">
                    <h3>Total Revenue</h3>
                    <p className="metric-value neon-cyan">$124,500</p>
                </div>
                <div className="glass-panel metric-card">
                    <h3>Total Sales</h3>
                    <p className="metric-value neon-violet">1,420</p>
                </div>
                <div className="glass-panel metric-card">
                    <h3>Avg Order Value</h3>
                    <p className="metric-value neon-pink">$87.67</p>
                </div>
            </div>
            <div className="glass-panel chart-container">
                <p>Chart visualization goes here...</p>
            </div>
        </div>
    );
};

export default Reports;
