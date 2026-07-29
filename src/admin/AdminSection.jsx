import React from 'react';
import { Routes, Route } from 'react-router-dom';
import RequireStaff from './layout/RequireStaff';
import RequireAdmin from './layout/RequireAdmin';
import AdminLayout from './layout/AdminLayout';
import './styles/global.css';

import Login from './pages/Login/Login';
import Dashboard from './pages/Dashboard/Dashboard';
import Products from './pages/Products/Products';
import Categories from './pages/Categories/Categories';
import Orders from './pages/Orders/Orders';
import POS from './pages/POS/POS';
import Sales from './pages/Sales/Sales';
import Finance from './pages/Finance/Finance';
import Debtors from './pages/Debtors/Debtors';
import Inventory from './pages/Inventory/Inventory';
import Suppliers from './pages/Suppliers/Suppliers';
import Purchases from './pages/Purchases/Purchases';
import Returns from './pages/Returns/Returns';
import Discounts from './pages/Discounts/Discounts';
import Reports from './pages/Reports/Reports';
import Users from './pages/Users/Users';
import AuditLogs from './pages/AuditLogs/AuditLogs';
import Notifications from './pages/Notifications/Notifications';
import Barcodes from './pages/Barcodes/Barcodes';

const AdminSection = () => {
  return (
    <Routes>
      <Route path="/admin/login" element={<Login />} />

      <Route path="/admin" element={<RequireStaff><AdminLayout /></RequireStaff>}>
        <Route index element={<Dashboard />} />
        <Route path="mahsulotlar" element={<Products />} />
        <Route path="kategoriyalar" element={<RequireAdmin><Categories /></RequireAdmin>} />
        <Route path="buyurtmalar" element={<Orders />} />
        <Route path="pos" element={<POS />} />
        <Route path="sotuvlar" element={<Sales />} />
        <Route path="moliya" element={<Finance />} />
        <Route path="qarzdorlar" element={<Debtors />} />
        <Route path="ombor" element={<Inventory />} />
        <Route path="yetkazib-beruvchilar" element={<Suppliers />} />
        <Route path="xaridlar" element={<Purchases />} />
        <Route path="qaytarishlar" element={<Returns />} />
        <Route path="chegirmalar" element={<Discounts />} />
        <Route path="hisobotlar" element={<Reports />} />
        <Route path="foydalanuvchilar" element={<RequireAdmin><Users /></RequireAdmin>} />
        <Route path="audit-log" element={<RequireAdmin><AuditLogs /></RequireAdmin>} />
        <Route path="bildirishnomalar" element={<Notifications />} />
        <Route path="barkodlar" element={<Barcodes />} />
        <Route path="*" element={<div style={{ padding: 40 }}>Sahifa topilmadi</div>} />
      </Route>
    </Routes>
  );
};

export default AdminSection;
