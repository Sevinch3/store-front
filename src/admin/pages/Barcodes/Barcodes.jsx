import React, { useState } from 'react';
import './Barcodes.css';
import DataTable from '../../components/DataTable/DataTable';

const Barcodes = () => {
    const [products] = useState([
        { id: 1, name: 'Silk Dress', sku: 'SKU-SD-001', barcode: '123456789012' },
        { id: 2, name: 'Leather Jacket', sku: 'SKU-LJ-002', barcode: '123456789013' },
        { id: 3, name: 'Denim Jeans', sku: 'SKU-DJ-003', barcode: '123456789014' },
    ]);

    const handlePrint = (sku) => {
        alert(`Printing label for ${sku}...`);
    };

    const columns = [
        { key: 'name', label: 'Product Name' },
        { key: 'sku', label: 'SKU' },
        { key: 'barcode', label: 'Barcode' },
        { key: 'actions', label: 'Actions' }
    ];

    const dataWithActions = products.map(p => ({
        ...p,
        sku: <span className="neon-text-violet">{p.sku}</span>,
        barcode: <span className="neon-text-cyan">{p.barcode}</span>,
        actions: (
            <button className="btn-small print-btn" onClick={() => handlePrint(p.sku)}>
                Print Label
            </button>
        )
    }));

    return (
        <div className="page-container barcodes-page">
            <header className="page-header">
                <h1>Barcode Generator & Labels</h1>
                <button className="btn-primary">Generate New</button>
            </header>
            <div className="glass-panel table-container">
                <DataTable columns={columns} data={dataWithActions} />
            </div>
        </div>
    );
};

export default Barcodes;
