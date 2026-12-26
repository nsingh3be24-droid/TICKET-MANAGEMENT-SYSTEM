import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Blocks access to a route unless the user is logged in.
// If not logged in, redirects to the login page.
const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return <p style={{ padding: 20 }}>Loading...</p>;
  if (!user) return <Navigate to="/login" replace />;

  return children;
};

export default PrivateRoute;
