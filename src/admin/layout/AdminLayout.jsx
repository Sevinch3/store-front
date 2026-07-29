import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Sidebar from '../components/Sidebar/Sidebar';
import Navbar from '../components/Navbar/Navbar';
import '../styles/global.css';

const AdminLayout = () => {
  const { user } = useAuth();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="admin-app">
      <div className="layout-container">
        <Sidebar collapsed={collapsed} user={user} />
        <div className={`main-content ${collapsed ? 'collapsed' : ''}`}>
          <Navbar collapsed={collapsed} setCollapsed={setCollapsed} user={user} />
          <div className="page-content">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
