import React from 'react';
import { Navigate } from 'react-router-dom';

// ProtectedRoute checks for JWT token in localStorage. If missing, redirect to /login.
const ProtectedRoute = ({ children }) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
};

export default ProtectedRoute;
