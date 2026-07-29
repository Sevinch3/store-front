import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, Search, Bell, ChevronDown } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';
import { notificationsAdminAPI } from '../../services/adminApi';
import './Navbar.css';

const Navbar = ({ collapsed, setCollapsed, user }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const dropdownRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    notificationsAdminAPI.getUnreadCount()
      .then(({ data }) => { if (!cancelled) setUnreadCount(data?.count ?? data ?? 0); })
      .catch(() => {});
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    function onClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchTerm.trim();
    if (q) navigate(`/admin/mahsulotlar?search=${encodeURIComponent(q)}`);
  };

  return (
    <header className="navbar glass-panel">
      <div className="navbar-left">
        <button className="hamburger" onClick={() => setCollapsed(!collapsed)} aria-label="Menyu">
          <Menu size={22} />
        </button>
        <form className="search-box" onSubmit={handleSearchSubmit}>
          <span className="search-icon"><Search size={16} /></span>
          <input
            type="text"
            placeholder="Mahsulot qidirish..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </form>
      </div>
      <div className="navbar-right">
        <button
          className="notification-btn"
          onClick={() => navigate('/admin/bildirishnomalar')}
          aria-label="Bildirishnomalar"
        >
          <Bell size={20} />
          {unreadCount > 0 && <span className="badge">{unreadCount > 99 ? '99+' : unreadCount}</span>}
        </button>
        <div className="profile-dropdown" ref={dropdownRef}>
          <div className="profile-trigger" onClick={() => setDropdownOpen(!dropdownOpen)}>
            <div className="avatar-small">{(user?.name || 'A').charAt(0).toUpperCase()}</div>
            <span>{user?.name || 'Admin'}</span>
            <span className="arrow"><ChevronDown size={14} /></span>
          </div>
          {dropdownOpen && (
            <div className="dropdown-menu glass-panel">
              <button onClick={() => { setDropdownOpen(false); navigate('/profil'); }}>Profil</button>
              <button onClick={() => { setDropdownOpen(false); navigate('/profil'); }}>Parolni o'zgartirish</button>
              <button className="text-error" onClick={logout}>Chiqish</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
