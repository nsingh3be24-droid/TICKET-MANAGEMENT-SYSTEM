import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Blocks access unless the logged-in user's role is in the allowed list.
// Example usage: <RoleRoute roles={['admin']}><AdminUsers /></RoleRoute>
const RoleRoute = ({ roles, children }) => {
  const { user, loading } = useAuth();

  if (loading) return <p style={{ padding: 20 }}>Loading...</p>;
  if (!user) return <Navigate to="/login" replace />;
  if (!roles.includes(user.role)) return <Navigate to="/dashboard" replace />;

  return children;
};

export default RoleRoute;
