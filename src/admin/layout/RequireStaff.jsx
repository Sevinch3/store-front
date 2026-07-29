import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

/**
 * /admin/* ostidagi hamma narsani himoya qiladi: faqat tizimga kirgan va
 * roli admin yoki seller (kassir) bo'lgan foydalanuvchi kira oladi.
 * - Kirmagan bo'lsa -> /admin/login
 * - Kirgan, lekin mijoz (customer) bo'lsa -> bosh sahifa
 */
const RequireStaff = ({ children }) => {
  const { user, isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="admin-app admin-boot-loading">
        <div className="admin-boot-spinner" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace state={{ from: location }} />;
  }

  if (user?.role !== 'admin' && user?.role !== 'seller') {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default RequireStaff;
