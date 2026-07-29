import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, Shirt, FolderTree, PackageCheck, ShoppingCart, Receipt,
  Landmark, NotebookText, Boxes, Truck, ShoppingBag, Undo2, Tag, TrendingUp,
  Users, ScanBarcode, Bell, ClipboardList,
} from 'lucide-react';
import './Sidebar.css';

// `roles: null` — admin va seller (kassir) ikkalasi ham ko'radi.
// `roles: ['admin']` — faqat admin ko'radi (xodimlar, audit log kabi nozik bo'limlar).
const navItems = [
  { path: '/admin', label: 'Dashboard', Icon: LayoutDashboard, end: true, roles: null },
  { path: '/admin/mahsulotlar', label: 'Mahsulotlar', Icon: Shirt, roles: null },
  { path: '/admin/kategoriyalar', label: 'Kategoriyalar', Icon: FolderTree, roles: ['admin'] },
  { path: '/admin/buyurtmalar', label: 'Buyurtmalar', Icon: PackageCheck, roles: null },
  { path: '/admin/pos', label: 'POS (Kassa)', Icon: ShoppingCart, roles: null },
  { path: '/admin/sotuvlar', label: 'Sotuvlar', Icon: Receipt, roles: null },
  { path: '/admin/moliya', label: 'Moliya', Icon: Landmark, roles: null },
  { path: '/admin/qarzdorlar', label: 'Qarzdorlar', Icon: NotebookText, roles: null },
  { path: '/admin/ombor', label: 'Ombor', Icon: Boxes, roles: null },
  { path: '/admin/yetkazib-beruvchilar', label: 'Yetkazib beruvchilar', Icon: Truck, roles: null },
  { path: '/admin/xaridlar', label: 'Xaridlar', Icon: ShoppingBag, roles: null },
  { path: '/admin/qaytarishlar', label: 'Qaytarishlar', Icon: Undo2, roles: null },
  { path: '/admin/chegirmalar', label: 'Chegirmalar', Icon: Tag, roles: null },
  { path: '/admin/hisobotlar', label: 'Hisobotlar', Icon: TrendingUp, roles: null },
  { path: '/admin/foydalanuvchilar', label: 'Foydalanuvchilar', Icon: Users, roles: ['admin'] },
  { path: '/admin/barkodlar', label: 'Barkodlar', Icon: ScanBarcode, roles: null },
  { path: '/admin/bildirishnomalar', label: 'Bildirishnomalar', Icon: Bell, roles: null },
  { path: '/admin/audit-log', label: 'Audit Log', Icon: ClipboardList, roles: ['admin'] },
];

const Sidebar = ({ collapsed, user }) => {
  const visibleItems = navItems.filter((item) => !item.roles || item.roles.includes(user?.role));

  return (
    <aside className={`sidebar glass-panel ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <h2 className="logo neon-text-violet">{collapsed ? 'LW' : 'LuxeWear'}</h2>
      </div>
      <nav className="sidebar-nav">
        {visibleItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.end}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            title={collapsed ? item.label : ''}
          >
            <span className="nav-icon"><item.Icon size={18} strokeWidth={2} /></span>
            {!collapsed && <span className="nav-label">{item.label}</span>}
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-footer">
        <div className="user-profile">
          <div className="avatar">{(user?.name || 'A').charAt(0).toUpperCase()}</div>
          {!collapsed && (
            <div className="user-info">
              <h4>{user?.name || 'Admin'}</h4>
              <p>{user?.role === 'admin' ? 'Administrator' : user?.role === 'seller' ? 'Kassir' : user?.role}</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
