import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import StatCard from '../components/StatCard';
import '../styles/Dashboard.css';

const DashboardAgent = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get('/dashboard/stats').then((res) => setStats(res.data));
  }, []);

  if (!stats) return <p className="page-container">Loading dashboard...</p>;

  return (
    <div className="page-container">
      <h1>Agent Dashboard</h1>
      <p className="page-subtitle">Summary of tickets assigned to you</p>

      <div className="stats-grid">
        <StatCard label="Assigned to Me" value={stats.totalTickets} color="#2563eb" />
        <StatCard label="Open" value={stats.open} color="#2563eb" />
        <StatCard label="In Progress" value={stats.inProgress} color="#d97706" />
        <StatCard label="Resolved" value={stats.resolved} color="#16a34a" />
        <StatCard label="Closed" value={stats.closed} color="#6b7280" />
      </div>

      <div className="quick-links">
        <Link to="/my-tickets" className="btn-secondary">View My Assigned Tickets</Link>
      </div>
    </div>
  );
};

export default DashboardAgent;
