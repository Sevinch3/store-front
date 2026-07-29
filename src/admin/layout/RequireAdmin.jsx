import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

/**
 * RequireStaff ichida qo'shimcha qatlam: kassir (seller) kira olmaydigan,
 * faqat administrator uchun bo'lgan sahifalar (Foydalanuvchilar, Audit Log,
 * Kategoriyalar) uchun. RequireStaff allaqachon autentifikatsiyani
 * tekshirganidan keyin ishlaydi, shu bois faqat rolni tekshiradi.
 */
const RequireAdmin = ({ children }) => {
  const { user } = useAuth();

  if (user?.role !== 'admin') {
    return <Navigate to="/admin" replace />;
  }

  return children;
};

export default RequireAdmin;
