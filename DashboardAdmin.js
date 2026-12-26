import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import StatCard from '../components/StatCard';
import '../styles/Dashboard.css';

const DashboardAdmin = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get('/dashboard/stats').then((res) => setStats(res.data));
  }, []);

  if (!stats) return <p className="page-container">Loading dashboard...</p>;

  return (
    <div className="page-container">
      <h1>Admin Dashboard</h1>
      <p className="page-subtitle">Overview of all tickets and users in the system</p>

      <div className="stats-grid">
        <StatCard label="Total Tickets" value={stats.totalTickets} color="#2563eb" />
        <StatCard label="Open" value={stats.open} color="#2563eb" />
        <StatCard label="In Progress" value={stats.inProgress} color="#d97706" />
        <StatCard label="Resolved" value={stats.resolved} color="#16a34a" />
        <StatCard label="Closed" value={stats.closed} color="#6b7280" />
        <StatCard label="Unassigned" value={stats.unassigned} color="#dc2626" />
        <StatCard label="Total Users" value={stats.totalUsers} color="#7c3aed" />
        <StatCard label="Agents" value={stats.totalAgents} color="#0891b2" />
        <StatCard label="Customers" value={stats.totalCustomers} color="#059669" />
      </div>

      <div className="quick-links">
        <Link to="/tickets" className="btn-secondary">View All Tickets</Link>
        <Link to="/admin/assign" className="btn-secondary">Assign Tickets</Link>
        <Link to="/admin/users" className="btn-secondary">Manage Users</Link>
      </div>
    </div>
  );
};

export default DashboardAdmin;
