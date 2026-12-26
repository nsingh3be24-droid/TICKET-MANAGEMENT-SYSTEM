import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

import Navbar from './components/Navbar';
import PrivateRoute from './components/PrivateRoute';
import RoleRoute from './components/RoleRoute';

import Login from './pages/Login';
import Register from './pages/Register';
import DashboardAdmin from './pages/DashboardAdmin';
import DashboardAgent from './pages/DashboardAgent';
import DashboardCustomer from './pages/DashboardCustomer';
import TicketCreate from './pages/TicketCreate';
import TicketList from './pages/TicketList';
import TicketDetail from './pages/TicketDetail';
import AgentTickets from './pages/AgentTickets';
import AdminUsers from './pages/AdminUsers';
import AdminAssign from './pages/AdminAssign';

// Picks the right dashboard component based on the logged-in user's role
const RoleBasedDashboard = () => {
  const { user } = useAuth();
  if (user.role === 'admin') return <DashboardAdmin />;
  if (user.role === 'agent') return <DashboardAgent />;
  return <DashboardCustomer />;
};

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <RoleBasedDashboard />
            </PrivateRoute>
          }
        />

        <Route
          path="/tickets"
          element={
            <PrivateRoute>
              <TicketList title="Tickets" />
            </PrivateRoute>
          }
        />

        <Route
          path="/tickets/new"
          element={
            <RoleRoute roles={['customer']}>
              <TicketCreate />
            </RoleRoute>
          }
        />

        <Route
          path="/tickets/:id"
          element={
            <PrivateRoute>
              <TicketDetail />
            </PrivateRoute>
          }
        />

        <Route
          path="/my-tickets"
          element={
            <RoleRoute roles={['agent']}>
              <AgentTickets />
            </RoleRoute>
          }
        />

        <Route
          path="/admin/users"
          element={
            <RoleRoute roles={['admin']}>
              <AdminUsers />
            </RoleRoute>
          }
        />

        <Route
          path="/admin/assign"
          element={
            <RoleRoute roles={['admin']}>
              <AdminAssign />
            </RoleRoute>
          }
        />

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </>
  );
}

export default App;
